// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ETaxation {
    /* -------------------------------------------------------------------------- */
    /*                                DATA MODELS                                 */
    /* -------------------------------------------------------------------------- */

    struct Taxpayer {
        bool registered;
        string name;
        string taxId;
        uint256 totalIncome;
        uint256 totalTaxPaid;
        uint256 totalDeductions;
        mapping(uint256 => TaxFiling) filings; // year => filing
        mapping(uint256 => bool) filedForYear; // track per-year completion
    }

    struct TaxFiling {
        bool exists;
        bool approved;
        uint256 reportedIncome;
        uint256 claimedDeductions;
        uint256 taxableIncome;
        uint256 calculatedTax;
        uint256 paidAmount;
        uint256 filingDate;
        string documentHash;
    }

    struct TaxRate {
        uint256 minIncome;
        uint256 maxIncome;
        uint256 rate; // basis points
    }

    /* -------------------------------------------------------------------------- */
    /*                                STATE VARS                                  */
    /* -------------------------------------------------------------------------- */

    address public taxAuthority;
    uint256 public currentTaxYear;
    uint256 public totalTaxCollected;

    uint256 public constant MAX_DEDUCTION_PERCENT = 5000; // 50% max deduction

    mapping(address => Taxpayer) public taxpayers;
    mapping(uint256 => TaxRate[]) public taxBrackets;
    mapping(uint256 => uint256) public filingDeadlines;

    /* -------------------------------------------------------------------------- */
    /*                                   EVENTS                                   */
    /* -------------------------------------------------------------------------- */

    event TaxpayerRegistered(address indexed user, string taxId);
    event TaxFiled(address indexed user, uint256 indexed year, uint256 tax);
    event TaxPaid(address indexed user, uint256 year, uint256 amount);
    event TaxRefunded(address indexed user, uint256 year, uint256 amount);
    event TaxFilingApproved(address indexed user, uint256 year);
    event TaxFilingRejected(address indexed user, uint256 year, string reason);
    event TaxBracketUpdated(uint256 year);
    event FilingDeadlineSet(uint256 year, uint256 deadline);
    event TaxAuthorityTransferred(address oldAuth, address newAuth);

    /* -------------------------------------------------------------------------- */
    /*                                  MODIFIERS                                 */
    /* -------------------------------------------------------------------------- */

    modifier onlyTaxAuthority() {
        require(msg.sender == taxAuthority, "Not tax authority");
        _;
    }

    modifier onlyRegistered() {
        require(taxpayers[msg.sender].registered, "Not registered");
        _;
    }

    /* -------------------------------------------------------------------------- */
    /*                                CONSTRUCTOR                                 */
    /* -------------------------------------------------------------------------- */

    constructor() {
        taxAuthority = msg.sender;
        currentTaxYear = 2025;

        // Create sample brackets (using simple integers, NOT "ether" units)
        taxBrackets[2025].push(TaxRate(0, 10000, 1000));      // 10%
        taxBrackets[2025].push(TaxRate(10000, 50000, 1500)); // 15%
        taxBrackets[2025].push(TaxRate(50000, 100000, 2500));// 25%
        taxBrackets[2025].push(TaxRate(100000, type(uint256).max, 3500));

        filingDeadlines[2025] = 1704067199; // Dec 31, 2023
    }

    /* -------------------------------------------------------------------------- */
    /*                              TAXPAYER FUNCTIONS                             */
    /* -------------------------------------------------------------------------- */

    function registerTaxpayer(string calldata _name, string calldata _taxId) external {
        Taxpayer storage t = taxpayers[msg.sender];
        require(!t.registered, "Already registered");

        t.registered = true;
        t.name = _name;
        t.taxId = _taxId;

        emit TaxpayerRegistered(msg.sender, _taxId);
    }

    function fileTaxReturn(
        uint256 year,
        uint256 income,
        uint256 deductions,
        string calldata docHash
    ) external onlyRegistered {
        Taxpayer storage tp = taxpayers[msg.sender];

        require(year <= currentTaxYear, "Cannot file future years");
        require(block.timestamp <= filingDeadlines[year], "Deadline passed");
        require(!tp.filedForYear[year], "Already filed this year");
        require(deductions <= (income * MAX_DEDUCTION_PERCENT) / 10000, "Too many deductions");

        uint256 taxableIncome = income > deductions ? income - deductions : 0;

        uint256 tax = calculateTax(year, taxableIncome);

        TaxFiling storage f = tp.filings[year];
        f.exists = true;
        f.reportedIncome = income;
        f.claimedDeductions = deductions;
        f.taxableIncome = taxableIncome;
        f.calculatedTax = tax;
        f.filingDate = block.timestamp;
        f.documentHash = docHash;

        tp.totalIncome += income;
        tp.totalDeductions += deductions;
        tp.filedForYear[year] = true;

        emit TaxFiled(msg.sender, year, tax);
    }

    function payTax(uint256 year) external payable onlyRegistered {
        TaxFiling storage f = taxpayers[msg.sender].filings[year];
        require(f.exists, "No filing");
        require(!f.approved, "Already approved");

        f.paidAmount += msg.value;
        taxpayers[msg.sender].totalTaxPaid += msg.value;
        totalTaxCollected += msg.value;

        emit TaxPaid(msg.sender, year, msg.value);
    }

    /* -------------------------------------------------------------------------- */
    /*                           TAX AUTHORITY FUNCTIONS                           */
    /* -------------------------------------------------------------------------- */

    function approveTaxFiling(address user, uint256 year) external onlyTaxAuthority {
        TaxFiling storage f = taxpayers[user].filings[year];
        require(f.exists, "No filing");
        require(!f.approved, "Already approved");
        require(f.paidAmount >= f.calculatedTax, "Underpaid");

        f.approved = true;

        // Refund overpayment
        if (f.paidAmount > f.calculatedTax) {
            uint256 refund = f.paidAmount - f.calculatedTax;

            f.paidAmount = f.calculatedTax;
            taxpayers[user].totalTaxPaid -= refund;
            totalTaxCollected -= refund;

            payable(user).transfer(refund);

            emit TaxRefunded(user, year, refund);
        }

        emit TaxFilingApproved(user, year);
    }

    function rejectTaxFiling(address user, uint256 year, string calldata reason)
        external
        onlyTaxAuthority
    {
        TaxFiling storage f = taxpayers[user].filings[year];
        require(f.exists, "No filing");
        require(!f.approved, "Already approved");

        taxpayers[user].filedForYear[year] = false; // allow re-filing

        emit TaxFilingRejected(user, year, reason);
    }

    function updateTaxBrackets(uint256 year, TaxRate[] calldata newBrackets)
        external
        onlyTaxAuthority
    {
        require(newBrackets.length > 0, "Empty brackets");

        delete taxBrackets[year];

        for (uint256 i = 0; i < newBrackets.length; i++) {
            require(newBrackets[i].rate <= 10000, "Invalid rate");
            taxBrackets[year].push(newBrackets[i]);
        }

        emit TaxBracketUpdated(year);
    }

    function setFilingDeadline(uint256 year, uint256 deadline) external onlyTaxAuthority {
        filingDeadlines[year] = deadline;
        emit FilingDeadlineSet(year, deadline);
    }

    function setCurrentTaxYear(uint256 year) external onlyTaxAuthority {
        require(year > currentTaxYear, "Year must increase");
        currentTaxYear = year;
    }

    function transferTaxAuthority(address newAuth) external onlyTaxAuthority {
        require(newAuth != address(0), "Invalid");
        emit TaxAuthorityTransferred(taxAuthority, newAuth);
        taxAuthority = newAuth;
    }

    function withdrawTaxes(uint256 amount) external onlyTaxAuthority {
        require(amount <= address(this).balance, "Insufficient balance");
        payable(taxAuthority).transfer(amount);
    }

    /* -------------------------------------------------------------------------- */
    /*                               TAX CALCULATION                               */
    /* -------------------------------------------------------------------------- */

    function calculateTax(uint256 year, uint256 income) public view returns (uint256) {
        TaxRate[] storage br = taxBrackets[year];
        require(br.length > 0, "No brackets");

        uint256 tax = 0;

        for (uint256 i = 0; i < br.length; i++) {
            TaxRate memory r = br[i];

            if (income <= r.minIncome) continue;

            uint256 taxable = min(income, r.maxIncome) - r.minIncome;
            tax += (taxable * r.rate) / 10000;

            if (income <= r.maxIncome) break;
        }

        return tax;
    }

    /* -------------------------------------------------------------------------- */
    /*                                   HELPERS                                   */
    /* -------------------------------------------------------------------------- */

    function min(uint256 a, uint256 b) internal pure returns (uint256) {
        return a < b ? a : b;
    }

    /* -------------------------------------------------------------------------- */
    /*                                VIEW FUNCTIONS                               */
    /* -------------------------------------------------------------------------- */

    function getFiling(address user, uint256 year)
        external
        view
        returns (TaxFiling memory)
    {
        return taxpayers[user].filings[year];
    }

    function getTaxBrackets(uint256 year) external view returns (TaxRate[] memory) {
        return taxBrackets[year];
    }

    function getTaxpayer(address user)
        external
        view
        returns (
            string memory name,
            string memory taxId,
            uint256 totalIncome,
            uint256 totalTaxPaid,
            uint256 totalDeductions
        )
    {
        Taxpayer storage tp = taxpayers[user];

        return (
            tp.name,
            tp.taxId,
            tp.totalIncome,
            tp.totalTaxPaid,
            tp.totalDeductions
        );
    }
}
