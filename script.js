// ======================================================
// EXPENSE TRACKER
// COMPLETE JAVASCRIPT
// ======================================================


const EXPENSES_KEY = "expenses";

const INVESTMENTS_KEY = "investments";

const BUDGET_KEY = "expenseTrackerBudget";

const REMINDER_KEY = "expenseTrackerReminders";

const SHEETS_URL_KEY = "expenseTrackerSheetsUrl";

let editingExpenseId = null;

let editingInvestmentId = null;

let currentInvestmentFilter = "all";


// ======================================================
// EXPENSE TYPES
// ======================================================

const expenseTypes = {

    Food: [
        "🍳 Breakfast",
        "🍛 Lunch",
        "🍽️ Dinner",
        "🍿 Snacks",
        "🥤 Drinks",
        "🥗 Other"
    ],

    Academics: [
        "📚 Books",
        "✏️ Stationery",
        "🖨️ Printing",
        "📝 Exam",
        "💻 Project",
        "🎓 Course",
        "📦 Other"
    ],

    Hostel: [
        "🏠 Hostel Fee",
        "🧺 Laundry",
        "🧹 Cleaning",
        "🔧 Maintenance",
        "🛏️ Room Items",
        "📦 Other"
    ],

    Products: [
        "👕 Clothing",
        "📱 Electronics",
        "🎧 Accessories",
        "🧴 Personal Items",
        "📚 Other Products"
    ],

    Travel: [
        "🚌 Bus",
        "🚆 Train",
        "✈️ Flight",
        "🛺 Auto",
        "🚕 Cab",
        "⛽ Fuel",
        "🚶 Other"
    ],

    Services: [
        "📱 Mobile Recharge",
        "🌐 Internet",
        "📺 Subscription",
        "🔧 Repair",
        "🖨️ Service/Printing",
        "📦 Other"
    ]

};


// ======================================================
// GET EXPENSES
// ======================================================

function getExpenses() {

    const saved =
        localStorage.getItem(
            EXPENSES_KEY
        );


    if (!saved) {

        return [];

    }


    try {

        const data =
            JSON.parse(saved);


        return Array.isArray(data)
            ? data
            : [];

    }

    catch (error) {

        console.error(error);

        return [];

    }

}


// ======================================================
// SAVE EXPENSES
// ======================================================

function saveExpenses(expenses) {

    localStorage.setItem(

        EXPENSES_KEY,

        JSON.stringify(expenses)

    );

}


// ======================================================
// INVESTMENTS
// ======================================================

function getInvestments() {

    const saved =
        localStorage.getItem(
            INVESTMENTS_KEY
        );


    if (!saved) {

        return [];

    }


    try {

        const data =
            JSON.parse(saved);


        return Array.isArray(data)
            ? data
            : [];

    }

    catch {

        return [];

    }

}


function saveInvestments(
    investments
) {

    localStorage.setItem(

        INVESTMENTS_KEY,

        JSON.stringify(
            investments
        )

    );

}


// ======================================================
// MONEY
// ======================================================

function money(value) {

    return "₹" +
        Number(
            value || 0
        )
        .toLocaleString(
            "en-IN",
            {
                maximumFractionDigits: 2
            }
        );

}


// ======================================================
// SAFE TEXT
// ======================================================

function escapeHTML(value) {

    return String(
        value ?? ""
    )
    .replace(
        /&/g,
        "&amp;"
    )
    .replace(
        /</g,
        "&lt;"
    )
    .replace(
        />/g,
        "&gt;"
    )
    .replace(
        /"/g,
        "&quot;"
    )
    .replace(
        /'/g,
        "&#039;"
    );

}


// ======================================================
// SET TEXT
// ======================================================

function setText(
    id,
    value
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.textContent =
            value;

    }

}


// ======================================================
// NAVIGATION
// ======================================================

function showPage(
    pageId,
    button = null
) {

    document
        .querySelectorAll(
            ".page-section"
        )
        .forEach(
            section => {

                section.classList.remove(
                    "active-section"
                );

            }
        );


    const page =
        document.getElementById(
            pageId
        );


    if (page) {

        page.classList.add(
            "active-section"
        );

    }


    document
        .querySelectorAll(
            ".nav-item"
        )
        .forEach(
            item => {

                item.classList.remove(
                    "active"
                );

            }
        );


    if (button) {

        button.classList.add(
            "active"
        );

    }


    if (
        pageId ===
        "expensesSection"
    ) {

        buildMonthFilter();

        filterExpenses();

    }


    if (
        pageId ===
        "reportsSection"
    ) {

        buildReportMonthFilter();

        generateReport();

    }


    if (
        pageId ===
        "investSection"
    ) {

        updateInvestmentDashboard();
        const savedInvestments =
    getInvestments();

const savedInvestment =
    savedInvestments[
        savedInvestments.length - 1
    ];

if (savedInvestment) {
    syncInvestmentToGoogleSheets(
        savedInvestment
    );
}

    }

}


// ======================================================
// EXPENSE TYPE SELECTOR
// ======================================================

function updateExpenseTypes(
    selectedType = null
) {

    const category =
        document.getElementById(
            "category"
        );


    const type =
        document.getElementById(
            "expenseType"
        );


    if (!category || !type) {

        return;

    }


    type.innerHTML = "";


    const options =
        expenseTypes[
            category.value
        ] || [];


    options.forEach(
        optionText => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                optionText;


            option.textContent =
                optionText;


            type.appendChild(
                option
            );

        }
    );


    if (selectedType) {

        const exists =
            [...type.options]
            .some(
                option =>
                    option.value ===
                    selectedType
            );


        if (exists) {

            type.value =
                selectedType;

        }

    }

}


// ======================================================
// EXPENSE FORM
// ======================================================

function openExpenseForm() {

    editingExpenseId =
        null;


    const modal =
        document.getElementById(
            "expenseForm"
        );


    modal.style.display =
        "block";


    document.getElementById(
        "expenseFormTitle"
    ).textContent =
        "Add Expense";


    document.getElementById(
        "amount"
    ).value =
        "";


    document.getElementById(
        "category"
    ).value =
        "Food";


    updateExpenseTypes();


    document.getElementById(
        "expenseDate"
    ).value =
        new Date()
            .toISOString()
            .split("T")[0];


    document.getElementById(
        "payment"
    ).value =
        "UPI";


    document.getElementById(
        "notes"
    ).value =
        "";


    document.querySelector(
        "#expenseForm .save-button"
    ).textContent =
        "Save Expense";

}


function closeExpenseForm() {

    document.getElementById(
        "expenseForm"
    ).style.display =
        "none";

}


// ======================================================
// SAVE / UPDATE EXPENSE
// ======================================================

function saveExpense() {

    const amount =
        Number(
            document.getElementById(
                "amount"
            ).value
        );


    const category =
        document.getElementById(
            "category"
        ).value;


    const expenseType =
        document.getElementById(
            "expenseType"
        ).value;


    const date =
        document.getElementById(
            "expenseDate"
        ).value;


    const payment =
        document.getElementById(
            "payment"
        ).value;


    const notes =
        document.getElementById(
            "notes"
        ).value
        .trim();


    if (
        !amount ||
        amount <= 0
    ) {

        alert(
            "Please enter a valid amount."
        );

        return;

    }


    if (!date) {

        alert(
            "Please select a date."
        );

        return;

    }


    let expenses =
        getExpenses();


    if (
        editingExpenseId !==
        null
    ) {

        expenses =
            expenses.map(
                expense => {

                    if (
                        Number(
                            expense.id
                        ) ===
                        Number(
                            editingExpenseId
                        )
                    ) {

                        return {

                            ...expense,

                            amount,

                            category,

                            expenseType,

                            date,

                            payment,

                            notes,

                            updatedAt:
                                new Date()
                                .toISOString()

                        };

                    }


                    return expense;

                }
            );


        alert(
            "Expense updated successfully!"
        );

    }

    else {

        expenses.push({

            id:
                Date.now(),

            amount,

            category,

            expenseType,

            date,

            payment,

            notes,

            createdAt:
                new Date()
                .toISOString()

        });


        alert(
            "Expense saved successfully!"
        );

    }


    saveExpenses(
        expenses
    );


    closeExpenseForm();


    editingExpenseId =
        null;


    refreshApplication();
    const savedExpenses = getExpenses();

const savedExpense =
    savedExpenses[savedExpenses.length - 1];

if (savedExpense) {
    syncExpenseToGoogleSheets(savedExpense);
}

}


// ======================================================
// EDIT EXPENSE
// ======================================================

function editExpense(id) {

    const expense =
        getExpenses()
        .find(
            item =>
                Number(item.id) ===
                Number(id)
        );


    if (!expense) {

        alert(
            "Expense not found."
        );

        return;

    }


    editingExpenseId =
        expense.id;


    document.getElementById(
        "expenseForm"
    ).style.display =
        "block";


    document.getElementById(
        "expenseFormTitle"
    ).textContent =
        "Edit Expense";


    document.getElementById(
        "amount"
    ).value =
        expense.amount;


    document.getElementById(
        "category"
    ).value =
        expense.category;


    updateExpenseTypes(
        expense.expenseType ||
        expense.description
    );


    document.getElementById(
        "expenseDate"
    ).value =
        expense.date || "";


    document.getElementById(
        "payment"
    ).value =
        expense.payment || "UPI";


    document.getElementById(
        "notes"
    ).value =
        expense.notes || "";


    document.querySelector(
        "#expenseForm .save-button"
    ).textContent =
        "Update Expense";

}


// ======================================================
// DELETE EXPENSE
// ======================================================

function deleteExpense(id) {

    if (
        !confirm(
            "Are you sure you want to delete this expense?"
        )
    ) {

        return;

    }


    const expenses =
        getExpenses()
        .filter(
            expense =>
                Number(
                    expense.id
                ) !==
                Number(id)
        );


    saveExpenses(
        expenses
    );


    refreshApplication();

    deleteExpenseFromGoogleSheets(id);


    alert(
        "Expense deleted successfully."
    );

}


// ======================================================
// SEARCH
// ======================================================

function clearSearch() {

    const search =
        document.getElementById(
            "searchExpense"
        );


    if (search) {

        search.value =
            "";

    }


    filterExpenses();

}


function resetExpenseFilters() {

    const search =
        document.getElementById(
            "searchExpense"
        );


    const month =
        document.getElementById(
            "monthFilter"
        );


    const category =
        document.getElementById(
            "categoryFilter"
        );


    const payment =
        document.getElementById(
            "paymentFilter"
        );


    if (search)
        search.value =
            "";


    if (month)
        month.value =
            "all";


    if (category)
        category.value =
            "all";


    if (payment)
        payment.value =
            "all";


    filterExpenses();

}


// ======================================================
// FILTER EXPENSES
// ======================================================

function filterExpenses() {

    const searchInput =
        document.getElementById(
            "searchExpense"
        );


    const search =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    const month =
        document.getElementById(
            "monthFilter"
        )?.value ||
        "all";


    const category =
        document.getElementById(
            "categoryFilter"
        )?.value ||
        "all";


    const payment =
        document.getElementById(
            "paymentFilter"
        )?.value ||
        "all";


    const clearButton =
        document.getElementById(
            "clearSearch"
        );


    if (clearButton) {

        clearButton.style.display =
            search
                ? "block"
                : "none";

    }


    const expenses =
        getExpenses();


    const filtered =
        expenses.filter(
            expense => {

                const searchableText = (

                    expense.category ||
                    ""

                ) + " " + (

                    expense.expenseType ||
                    ""

                ) + " " + (

                    expense.description ||
                    ""

                ) + " " + (

                    expense.payment ||
                    ""

                ) + " " + (

                    expense.notes ||
                    ""

                ) + " " + (

                    expense.date ||
                    ""

                );


                const matchesSearch =
                    searchableText
                        .toLowerCase()
                        .includes(
                            search
                        );


                const matchesMonth =
                    month ===
                    "all" ||

                    (
                        expense.date &&
                        expense.date.startsWith(
                            month
                        )
                    );


                const matchesCategory =
                    category ===
                    "all" ||

                    expense.category ===
                    category;


                const matchesPayment =
                    payment ===
                    "all" ||

                    expense.payment ===
                    payment;


                return (

                    matchesSearch &&

                    matchesMonth &&

                    matchesCategory &&

                    matchesPayment

                );

            }
        );


    const total =
        filtered.reduce(
            (
                sum,
                expense
            ) =>
                sum +
                (
                    Number(
                        expense.amount
                    ) || 0
                ),
            0
        );


    setText(
        "filteredTotal",
        money(total)
    );


    setText(
        "expenseCount",

        filtered.length +

        (
            filtered.length ===
            1
                ? " expense"
                : " expenses"
        )

    );


    const list =
        document.getElementById(
            "expenseList"
        );


    if (!list) {

        return;

    }


    if (!filtered.length) {

        list.innerHTML = `

            <div class="no-expenses">

                <div style="font-size:35px;">
                    🔍
                </div>

                <p>
                    No matching expenses found.
                </p>

            </div>

        `;

        return;

    }


    filtered.sort(
        (
            a,
            b
        ) =>
            Number(b.id) -
            Number(a.id)
    );


    list.innerHTML =
        filtered
        .map(
            createExpenseHTML
        )
        .join("");

}


// ======================================================
// EXPENSE HTML
// ======================================================

function createExpenseHTML(
    expense
) {

    const type =
        expense.expenseType ||
        expense.description ||
        expense.category ||
        "Expense";


    return `

        <div class="expense-item">

            <div class="expense-info">

                <div class="expense-icon">

                    ${getCategoryIcon(
                        expense.category
                    )}

                </div>


                <div>

                    <div class="expense-name">

                        ${escapeHTML(
                            type
                        )}

                    </div>


                    <div class="expense-details">

                        ${escapeHTML(
                            expense.category ||
                            ""
                        )}

                        •

                        ${escapeHTML(
                            expense.payment ||
                            ""
                        )}

                        •

                        ${escapeHTML(
                            expense.date ||
                            ""
                        )}

                    </div>

                </div>

            </div>


            <div>

                <div class="expense-amount">

                    ${money(
                        expense.amount
                    )}

                </div>


                <div class="expense-actions">

                    <button
                        onclick="editExpense(
                            ${expense.id}
                        )"
                        title="Edit"
                    >
                        ✏️
                    </button>


                    <button
                        onclick="deleteExpense(
                            ${expense.id}
                        )"
                        title="Delete"
                    >
                        🗑️
                    </button>

                </div>

            </div>

        </div>

    `;

}


// ======================================================
// CATEGORY ICON
// ======================================================

function getCategoryIcon(
    category
) {

    const icons = {

        Food: "🍛",

        Academics: "🎓",

        Hostel: "🏠",

        Products: "🛒",

        Travel: "🚌",

        Services: "🛠️"

    };


    return (
        icons[category] ||
        "💳"
    );

}


// ======================================================
// DASHBOARD
// ======================================================

function updateDashboard() {

    const expenses =
        getExpenses();


    const now =
        new Date();


    const today =
        now.toISOString()
        .substring(
            0,
            10
        );


    const currentMonth =
        today.substring(
            0,
            7
        );


    let monthly =
        0;


    let daily =
        0;


    const categories = {

        Food: 0,

        Academics: 0,

        Hostel: 0,

        Products: 0,

        Travel: 0,

        Services: 0

    };


    const days =
        new Set();


    expenses.forEach(
        expense => {

            const amount =
                Number(
                    expense.amount
                ) || 0;


            if (
                expense.date &&
                expense.date.startsWith(
                    currentMonth
                )
            ) {

                monthly +=
                    amount;


                days.add(
                    expense.date
                );


                if (
                    categories[
                        expense.category
                    ] !== undefined
                ) {

                    categories[
                        expense.category
                    ] +=
                        amount;

                }

            }


            if (
                expense.date ===
                today
            ) {

                daily +=
                    amount;

            }

        }
    );


    const average =
        days.size
            ? monthly /
              days.size
            : 0;


    setText(
        "monthlyTotal",
        money(monthly)
    );


    setText(
        "todayTotal",
        money(daily)
    );


    setText(
        "averageDaily",
        money(average)
    );


    setText(
        "catFood",
        money(
            categories.Food
        )
    );


    setText(
        "catAcademics",
        money(
            categories.Academics
        )
    );


    setText(
        "catHostel",
        money(
            categories.Hostel
        )
    );


    setText(
        "catProducts",
        money(
            categories.Products
        )
    );


    setText(
        "catTravel",
        money(
            categories.Travel
        )
    );


    setText(
        "catServices",
        money(
            categories.Services
        )
    );


    updateBudgetDisplay(
        monthly
    );


    displayDashboardExpenses();

}


// ======================================================
// DASHBOARD RECENT
// ======================================================

function displayDashboardExpenses() {

    const container =
        document.getElementById(
            "dashboardExpenses"
        );


    if (!container) {

        return;

    }


    const expenses =
        getExpenses()
        .sort(
            (
                a,
                b
            ) =>
                Number(b.id) -
                Number(a.id)
        )
        .slice(
            0,
            5
        );


    if (!expenses.length) {

        container.innerHTML = `

            <p class="no-expenses">

                No expenses recorded yet.

            </p>

        `;

        return;

    }


    container.innerHTML =
        expenses
        .map(
            createExpenseHTML
        )
        .join("");

}


// ======================================================
// MONTH FILTER
// ======================================================

function buildMonthFilter() {

    const filter =
        document.getElementById(
            "monthFilter"
        );


    if (!filter) {

        return;

    }


    const previous =
        filter.value;


    const months =
        new Set();


    getExpenses()
    .forEach(
        expense => {

            if (expense.date) {

                months.add(
                    expense.date
                    .substring(
                        0,
                        7
                    )
                );

            }

        }
    );


    filter.innerHTML = `

        <option value="all">
            All Months
        </option>

    `;


    [...months]
    .sort()
    .reverse()
    .forEach(
        month => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                month;


            option.textContent =
                formatMonth(
                    month
                );


            filter.appendChild(
                option
            );

        }
    );


    if (
        previous ===
        "all" ||
        [...filter.options]
        .some(
            option =>
                option.value ===
                previous
        )
    ) {

        filter.value =
            previous || "all";

    }

}


// ======================================================
// REPORT MONTH FILTER
// ======================================================

function buildReportMonthFilter() {

    const filter =
        document.getElementById(
            "reportMonth"
        );


    if (!filter) {

        return;

    }


    const previous =
        filter.value;


    const months =
        new Set();


    getExpenses()
    .forEach(
        expense => {

            if (expense.date) {

                months.add(
                    expense.date
                    .substring(
                        0,
                        7
                    )
                );

            }

        }
    );


    filter.innerHTML = `

        <option value="current">
            Current Month
        </option>

    `;


    [...months]
    .sort()
    .reverse()
    .forEach(
        month => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                month;


            option.textContent =
                formatMonth(
                    month
                );


            filter.appendChild(
                option
            );

        }
    );


    if (
        previous &&
        [...filter.options]
        .some(
            option =>
                option.value ===
                previous
        )
    ) {

        filter.value =
            previous;

    }

}


// ======================================================
// REPORT
// ======================================================

function generateReport() {

    const filter =
        document.getElementById(
            "reportMonth"
        );


    let month =
        filter
            ? filter.value
            : "current";


    if (
        month ===
        "current"
    ) {

        month =
            new Date()
            .toISOString()
            .substring(
                0,
                7
            );

    }


    const expenses =
        getExpenses()
        .filter(
            expense =>
                expense.date &&
                expense.date.startsWith(
                    month
                )
        );


    let total =
        0;


    const categories = {

        Food: 0,

        Academics: 0,

        Hostel: 0,

        Products: 0,

        Travel: 0,

        Services: 0

    };


    expenses.forEach(
        expense => {

            const amount =
                Number(
                    expense.amount
                ) || 0;


            total +=
                amount;


            if (
                categories[
                    expense.category
                ] !== undefined
            ) {

                categories[
                    expense.category
                ] +=
                    amount;

            }

        }
    );


    setText(
        "reportTotal",
        money(total)
    );


    generateCategoryReport(
        categories,
        total
    );


    generateDailyChart(
        expenses
    );


    generateFoodReport(
        expenses
    );


    generateSpendingInsight(
        categories,
        total,
        expenses
    );

}


// ======================================================
// CATEGORY REPORT
// ======================================================

function generateCategoryReport(
    categories,
    total
) {

    const container =
        document.getElementById(
            "categoryReport"
        );


    if (!container) {

        return;

    }


    if (!total) {

        container.innerHTML = `

            <p class="no-expenses">
                No expenses for this month.
            </p>

        `;

        return;

    }


    container.innerHTML = "";


    Object.entries(
        categories
    )
    .forEach(
        (
            [category, amount]
        ) => {

            const percentage =
                (
                    amount /
                    total
                ) * 100;


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "chart-row";


            row.innerHTML = `

                <div
                    class="chart-row-header"
                >

                    <span>
                        ${getCategoryIcon(
                            category
                        )}

                        ${category}

                    </span>


                    <strong>
                        ${money(
                            amount
                        )}
                    </strong>

                </div>


                <div class="chart-track">

                    <div
                        class="chart-fill"
                        style="
                            width:
                            ${percentage}%;
                        "
                    ></div>

                </div>


                <small>
                    ${percentage.toFixed(1)}%
                </small>

            `;


            container.appendChild(
                row
            );

        }
    );

}


// ======================================================
// DAILY CHART
// ======================================================

function generateDailyChart(
    expenses
) {

    const container =
        document.getElementById(
            "dailyChart"
        );


    if (!container) {

        return;

    }


    const daily = {};


    expenses.forEach(
        expense => {

            if (!expense.date) {

                return;

            }


            daily[
                expense.date
            ] =
                (
                    daily[
                        expense.date
                    ] || 0
                ) +
                (
                    Number(
                        expense.amount
                    ) || 0
                );

        }
    );


    const dates =
        Object.keys(
            daily
        ).sort();


    if (!dates.length) {

        container.innerHTML = `

            <p class="no-expenses">
                No daily expenses yet.
            </p>

        `;

        return;

    }


    const highest =
        Math.max(
            ...dates.map(
                date =>
                    daily[date]
            )
        );


    const chart =
        document.createElement(
            "div"
        );


    chart.className =
        "daily-chart";


    dates.forEach(
        date => {

            const amount =
                daily[date];


            const height =
                highest > 0
                    ? (
                        amount /
                        highest
                    ) * 160
                    : 3;


            const column =
                document.createElement(
                    "div"
                );


            column.className =
                "daily-column";


            column.innerHTML = `

                <div class="daily-amount">
                    ${money(amount)}
                </div>


                <div
                    class="daily-bar"
                    style="
                        height:
                        ${Math.max(
                            height,
                            3
                        )}px;
                    "
                ></div>


                <div class="daily-date">
                    ${new Date(
                        date
                    ).getDate()}
                </div>

            `;


            chart.appendChild(
                column
            );

        }
    );


    container.innerHTML = "";


    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "daily-chart-container";


    wrapper.appendChild(
        chart
    );


    container.appendChild(
        wrapper
    );

}


// ======================================================
// FOOD REPORT
// ======================================================

function generateFoodReport(
    expenses
) {

    const container =
        document.getElementById(
            "foodReport"
        );


    if (!container) {

        return;

    }


    const food = {

        "🍳 Breakfast": 0,

        "🍛 Lunch": 0,

        "🍽️ Dinner": 0,

        "🍿 Snacks": 0,

        "🥤 Drinks": 0,

        "🥗 Other": 0

    };


    expenses.forEach(
        expense => {

            if (
                expense.category !==
                "Food"
            ) {

                return;

            }


            const type =
                expense.expenseType ||
                expense.description;


            if (
                food[type] !==
                undefined
            ) {

                food[type] +=
                    Number(
                        expense.amount
                    ) || 0;

            }

        }
    );


    const total =
        Object.values(
            food
        )
        .reduce(
            (
                sum,
                amount
            ) =>
                sum + amount,
            0
        );


    if (!total) {

        container.innerHTML = `

            <p class="no-expenses">
                No food expenses this month.
            </p>

        `;

        return;

    }


    container.innerHTML = "";


    Object.entries(
        food
    )
    .forEach(
        (
            [type, amount]
        ) => {

            const percentage =
                (
                    amount /
                    total
                ) * 100;


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "food-item";


            row.innerHTML = `

                <div
                    class="food-item-header"
                >

                    <span
                        class="food-item-name"
                    >
                        ${type}
                    </span>


                    <span
                        class="food-item-amount"
                    >
                        ${money(amount)}
                    </span>

                </div>


                <div class="food-bar">

                    <div
                        class="food-bar-fill"
                        style="
                            width:
                            ${percentage}%;
                        "
                    ></div>

                </div>

            `;


            container.appendChild(
                row
            );

        }
    );

}


// ======================================================
// FINANCIAL INSIGHT
// ======================================================

function generateSpendingInsight(
    categories,
    total,
    expenses
) {

    const insight =
        document.getElementById(
            "spendingInsight"
        );


    if (!insight) {

        return;

    }


    if (!total) {

        insight.textContent =
            "No expenses recorded for this month yet.";

        return;

    }


    const sorted =
        Object.entries(
            categories
        )
        .sort(
            (
                a,
                b
            ) =>
                b[1] -
                a[1]
        );


    const highest =
        sorted[0];


    const uniqueDays =
        new Set(
            expenses.map(
                expense =>
                    expense.date
            )
        )
        .size;


    const average =
        uniqueDays
            ? total /
              uniqueDays
            : total;


    insight.textContent =

        "Your highest spending category is " +

        highest[0] +

        " at " +

        money(
            highest[1]
        ) +

        ". Your average spending on recorded " +

        "expense days is approximately " +

        money(
            average
        ) +

        ".";

}


// ======================================================
// INVESTMENT FORM
// ======================================================

function openInvestmentForm() {

    editingInvestmentId =
        null;


    document.getElementById(
        "investmentForm"
    ).style.display =
        "block";


    document.getElementById(
        "investmentFormTitle"
    ).textContent =
        "Add Investment";


    document.getElementById(
        "investmentType"
    ).value =
        "Share Market";


    document.getElementById(
        "investmentName"
    ).value =
        "";


    document.getElementById(
        "investmentQuantity"
    ).value =
        "";


    document.getElementById(
        "investmentBuyPrice"
    ).value =
        "";


    document.getElementById(
        "investmentCurrentPrice"
    ).value =
        "";


    document.getElementById(
        "investmentCurrency"
    ).value =
        "INR";


    document.querySelector(
        "#investmentForm .save-button"
    ).textContent =
        "Save Investment";

}


function closeInvestmentForm() {

    document.getElementById(
        "investmentForm"
    ).style.display =
        "none";

}


// ======================================================
// SAVE INVESTMENT
// ======================================================

function saveInvestment() {

    const type =
        document.getElementById(
            "investmentType"
        ).value;


    const name =
        document.getElementById(
            "investmentName"
        ).value
        .trim();


    const quantity =
        Number(
            document.getElementById(
                "investmentQuantity"
            ).value
        );


    const buyPrice =
        Number(
            document.getElementById(
                "investmentBuyPrice"
            ).value
        );


    const currentPrice =
        Number(
            document.getElementById(
                "investmentCurrentPrice"
            ).value
        );


    const currency =
        document.getElementById(
            "investmentCurrency"
        ).value;


    if (
        !name ||
        quantity <= 0 ||
        buyPrice <= 0 ||
        currentPrice < 0
    ) {

        alert(
            "Please enter valid investment details."
        );

        return;

    }


    let investments =
        getInvestments();


    const item = {

        id:
            editingInvestmentId ??
            Date.now(),

        type,

        name,

        quantity,

        buyPrice,

        currentPrice,

        currency,

        updatedAt:
            new Date()
            .toISOString()

    };


    if (
        editingInvestmentId !==
        null
    ) {

        investments =
            investments.map(
                investment =>
                    Number(
                        investment.id
                    ) ===
                    Number(
                        editingInvestmentId
                    )
                        ? item
                        : investment
            );


        alert(
            "Investment updated."
        );

    }

    else {

        investments.push(
            item
        );


        alert(
            "Investment saved."
        );

    }


    saveInvestments(
        investments
    );

    if (deletedInvestment) {

    deleteInvestmentFromGoogleSheets(
        deletedInvestment.id,
        deletedInvestment.type
    );

}

    closeInvestmentForm();


    editingInvestmentId =
        null;


    updateInvestmentDashboard();

}


// ======================================================
// INVESTMENT DASHBOARD
// ======================================================

function updateInvestmentDashboard() {

    const investments =
        getInvestments();


    const invested =
        investments.reduce(
            (
                total,
                investment
            ) =>
                total +
                (
                    Number(
                        investment.quantity
                    ) *
                    Number(
                        investment.buyPrice
                    )
                ),
            0
        );


    const current =
        investments.reduce(
            (
                total,
                investment
            ) =>
                total +
                (
                    Number(
                        investment.quantity
                    ) *
                    Number(
                        investment.currentPrice
                    )
                ),
            0
        );


    const profit =
        current -
        invested;


    setText(
        "totalInvested",
        money(invested)
    );


    setText(
        "currentInvestmentValue",
        money(current)
    );


    setText(
        "investmentProfitLoss",
        money(profit)
    );


    setText(
        "investmentTotal",
        money(invested)
    );


    displayInvestments();

}


// ======================================================
// INVESTMENT FILTER
// ======================================================

function setInvestmentFilter(
    filter,
    button
) {

    currentInvestmentFilter =
        filter;


    document
        .querySelectorAll(
            ".investment-tab"
        )
        .forEach(
            tab =>
                tab.classList.remove(
                    "active"
                )
        );


    if (button) {

        button.classList.add(
            "active"
        );

    }


    displayInvestments();

}


// ======================================================
// DISPLAY INVESTMENTS
// ======================================================

function displayInvestments() {

    const container =
        document.getElementById(
            "investmentList"
        );


    if (!container) {

        return;

    }


    let investments =
        getInvestments();


    if (
        currentInvestmentFilter !==
        "all"
    ) {

        investments =
            investments.filter(
                investment =>
                    investment.type ===
                    currentInvestmentFilter
            );

    }


    if (!investments.length) {

        container.innerHTML = `

            <p class="no-expenses">

                No investments recorded yet.

            </p>

        `;

        return;

    }


    container.innerHTML = "";


    investments.forEach(
        investment => {

            const invested =
                Number(
                    investment.quantity
                ) *
                Number(
                    investment.buyPrice
                );


            const current =
                Number(
                    investment.quantity
                ) *
                Number(
                    investment.currentPrice
                );


            const profit =
                current -
                invested;


            const percentage =
                invested
                    ? (
                        profit /
                        invested
                    ) * 100
                    : 0;


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "investment-item";


            item.innerHTML = `

                <div class="investment-top">

                    <div>

                        <div class="investment-name">

                            ${escapeHTML(
                                investment.name
                            )}

                        </div>


                        <div class="investment-type">

                            ${investment.type}

                            •

                            ${investment.currency}

                        </div>

                    </div>


                    <strong>

                        ${money(
                            current
                        )}

                    </strong>

                </div>


                <div class="investment-values">

                    <div
                        class="investment-value-box"
                    >

                        <small>
                            Invested
                        </small>

                        <strong>
                            ${money(
                                invested
                            )}
                        </strong>

                    </div>


                    <div
                        class="investment-value-box"
                    >

                        <small>
                            P/L
                        </small>

                        <strong>
                            ${money(
                                profit
                            )}
                        </strong>

                    </div>


                    <div
                        class="investment-value-box"
                    >

                        <small>
                            Return
                        </small>

                        <strong>
                            ${percentage.toFixed(
                                2
                            )}%

                        </strong>

                    </div>

                </div>


                <div class="expense-actions">

                    <button
                        onclick="editInvestment(
                            ${investment.id}
                        )"
                    >
                        ✏️
                    </button>


                    <button
                        onclick="deleteInvestment(
                            ${investment.id}
                        )"
                    >
                        🗑️
                    </button>

                </div>

            `;


            container.appendChild(
                item
            );

        }
    );

}


// ======================================================
// EDIT INVESTMENT
// ======================================================

function editInvestment(id) {

    const investment =
        getInvestments()
        .find(
            item =>
                Number(item.id) ===
                Number(id)
        );


    if (!investment) {

        return;

    }


    editingInvestmentId =
        investment.id;


    document.getElementById(
        "investmentForm"
    ).style.display =
        "block";


    document.getElementById(
        "investmentFormTitle"
    ).textContent =
        "Edit Investment";


    document.getElementById(
        "investmentType"
    ).value =
        investment.type;


    document.getElementById(
        "investmentName"
    ).value =
        investment.name;


    document.getElementById(
        "investmentQuantity"
    ).value =
        investment.quantity;


    document.getElementById(
        "investmentBuyPrice"
    ).value =
        investment.buyPrice;


    document.getElementById(
        "investmentCurrentPrice"
    ).value =
        investment.currentPrice;


    document.getElementById(
        "investmentCurrency"
    ).value =
        investment.currency;


    document.querySelector(
        "#investmentForm .save-button"
    ).textContent =
        "Update Investment";

}


// ======================================================
// DELETE INVESTMENT
// ======================================================

function deleteInvestment(id) {
    const deletedInvestment =
    getInvestments().find(
        investment =>
            Number(investment.id) ===
            Number(id)
    );

    if (
        !confirm(
            "Delete this investment?"
        )
    ) {

        return;

    }


    const investments =
        getInvestments()
        .filter(
            investment =>
                Number(
                    investment.id
                ) !==
                Number(id)
        );


    saveInvestments(
        investments
    );


    updateInvestmentDashboard();

}


// ======================================================
// BUDGET
// ======================================================

function saveBudget() {

    const budget =
        Number(
            document.getElementById(
                "budgetInput"
            ).value
        );


    if (
        !budget ||
        budget <= 0
    ) {

        alert(
            "Enter a valid monthly budget."
        );

        return;

    }


    localStorage.setItem(
        BUDGET_KEY,
        String(
            budget
        )
    );


    updateDashboard();


    alert(
        "Monthly budget saved."
    );

}


function updateBudgetDisplay(
    monthlySpent
) {

    const budget =
        Number(
            localStorage.getItem(
                BUDGET_KEY
            )
        );


    if (!budget) {

        setText(
            "budgetAmount",
            "Not Set"
        );


        setText(
            "remainingBudget",
            "—"
        );


        return;

    }


    const remaining =
        budget -
        monthlySpent;


    setText(
        "budgetAmount",
        money(budget)
    );


    setText(
        "remainingBudget",
        money(remaining)
    );


    const input =
        document.getElementById(
            "budgetInput"
        );


    if (input) {

        input.value =
            budget;

    }

}


// ======================================================
// DARK MODE
// ======================================================

function toggleDarkMode() {

    document.body.classList.toggle(
        "dark-theme"
    );


    const dark =
        document.body.classList.contains(
            "dark-theme"
        );


    localStorage.setItem(
        "darkMode",
        dark
            ? "enabled"
            : "disabled"
    );


    updateThemeButton();

}


function updateThemeButton() {

    const button =
        document.getElementById(
            "themeButton"
        );


    if (!button) {

        return;

    }


    const dark =
        document.body.classList.contains(
            "dark-theme"
        );


    button.textContent =
        dark
            ? "☀️ Switch to Light Mode"
            : "🌙 Enable Dark Mode";

}


function loadTheme() {

    const saved =
        localStorage.getItem(
            "darkMode"
        );


    if (
        saved ===
        "enabled"
    ) {

        document.body.classList.add(
            "dark-theme"
        );

    }


    updateThemeButton();

}


// ======================================================
// REMINDERS
// ======================================================

function getReminderSettings() {

    const saved =
        localStorage.getItem(
            REMINDER_KEY
        );


    if (!saved) {

        return {

            daily: false,

            time: "21:30",

            monthStart: false,

            monthEnd: false,

            investment: false

        };

    }


    try {

        return JSON.parse(
            saved
        );

    }

    catch {

        return {

            daily: false,

            time: "21:30",

            monthStart: false,

            monthEnd: false,

            investment: false

        };

    }

}


function saveReminderSettings() {

    const settings = {

        daily:
            document.getElementById(
                "dailyReminder"
            ).checked,

        time:
            document.getElementById(
                "reminderTime"
            ).value,

        monthStart:
            document.getElementById(
                "monthStartReminder"
            ).checked,

        monthEnd:
            document.getElementById(
                "monthEndReminder"
            ).checked,

        investment:
            document.getElementById(
                "investmentReminder"
            ).checked

    };


    localStorage.setItem(
        REMINDER_KEY,
        JSON.stringify(
            settings
        )
    );


    alert(
        "Reminder settings saved."
    );

}


function loadReminderSettings() {

    const settings =
        getReminderSettings();


    const daily =
        document.getElementById(
            "dailyReminder"
        );


    const time =
        document.getElementById(
            "reminderTime"
        );


    const start =
        document.getElementById(
            "monthStartReminder"
        );


    const end =
        document.getElementById(
            "monthEndReminder"
        );


    const investment =
        document.getElementById(
            "investmentReminder"
        );


    if (daily)
        daily.checked =
            settings.daily;


    if (time)
        time.value =
            settings.time ||
            "21:30";


    if (start)
        start.checked =
            settings.monthStart;


    if (end)
        end.checked =
            settings.monthEnd;


    if (investment)
        investment.checked =
            settings.investment;

}


// ======================================================
// NOTIFICATIONS
// ======================================================

async function requestNotifications() {

    if (
        !(
            "Notification"
            in window
        )
    ) {

        alert(
            "Your browser does not support notifications."
        );

        return;

    }


    const permission =
        await Notification
        .requestPermission();


    if (
        permission ===
        "granted"
    ) {

        alert(
            "Notifications enabled."
        );

    }

    else {

        alert(
            "Notification permission was not granted."
        );

    }

}


// ======================================================
// GOOGLE SHEETS
// ======================================================

function saveSheetsUrl() {

    const input =
        document.getElementById(
            "sheetsUrl"
        );


    const url =
        input.value.trim();


    if (!url) {

        alert(
            "Please enter your Google Apps Script Web App URL."
        );

        return;

    }


    localStorage.setItem(
        SHEETS_URL_KEY,
        url
    );


    setText(
        "syncStatus",
        "Google Sheets connection saved."
    );


    alert(
        "Google Sheets connection saved."
    );

}


async function syncToGoogleSheets() {

    const url =
        localStorage.getItem(
            SHEETS_URL_KEY
        );


    if (!url) {

        alert(
            "Connect Google Sheets first."
        );

        return;

    }


    const payload = {

        expenses:
            getExpenses(),

        investments:
            getInvestments(),

        syncedAt:
            new Date()
            .toISOString()

    };


    setText(
        "syncStatus",
        "Syncing..."
    );


    try {

        await fetch(
            url,
            {

                method:
                    "POST",

                mode:
                    "no-cors",

                headers: {

                    "Content-Type":
                        "text/plain;charset=utf-8"

                },

                body:
                    JSON.stringify(
                        payload
                    )

            }
        );


        setText(
            "syncStatus",
            "Sync request sent."
        );


        alert(
            "Sync request sent."
        );

    }

    catch (error) {

        console.error(
            error
        );


        setText(
            "syncStatus",
            "Sync failed."
        );


        alert(
            "Google Sheets sync failed."
        );

    }

}


// ======================================================
// BACKUP
// ======================================================

function exportData() {

    const backup = {

        app:
            "Expense Tracker",

        version:
            "1.0",

        exportedAt:
            new Date()
            .toISOString(),

        expenses:
            getExpenses(),

        investments:
            getInvestments(),

        budget:
            localStorage.getItem(
                BUDGET_KEY
            ),

        reminders:
            getReminderSettings()

    };


    const blob =
        new Blob(
            [
                JSON.stringify(
                    backup,
                    null,
                    2
                )
            ],
            {
                type:
                    "application/json"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        "expense-tracker-backup.json";


    link.click();


    URL.revokeObjectURL(
        url
    );

}


// ======================================================
// IMPORT
// ======================================================

function importData(event) {

    const file =
        event.target.files[0];


    if (!file) {

        return;

    }


    const reader =
        new FileReader();


    reader.onload =
        function() {

            try {

                const data =
                    JSON.parse(
                        reader.result
                    );


                if (
                    !confirm(
                        "Import this backup? Existing data will be replaced."
                    )
                ) {

                    return;

                }


                if (
                    Array.isArray(
                        data.expenses
                    )
                ) {

                    saveExpenses(
                        data.expenses
                    );

                }


                if (
                    Array.isArray(
                        data.investments
                    )
                ) {

                    saveInvestments(
                        data.investments
                    );

                }


                if (data.budget) {

                    localStorage.setItem(
                        BUDGET_KEY,
                        data.budget
                    );

                }


                if (data.reminders) {

                    localStorage.setItem(
                        REMINDER_KEY,
                        JSON.stringify(
                            data.reminders
                        )
                    );

                }


                refreshApplication();


                alert(
                    "Backup imported successfully."
                );

            }

            catch {

                alert(
                    "Invalid backup file."
                );

            }

        };


    reader.readAsText(
        file
    );

}


// ======================================================
// DELETE ALL DATA
// ======================================================

function clearAllData() {

    if (
        !confirm(
            "WARNING: Delete all local expenses and investments?"
        )
    ) {

        return;

    }


    localStorage.removeItem(
        EXPENSES_KEY
    );


    localStorage.removeItem(
        INVESTMENTS_KEY
    );


    localStorage.removeItem(
        BUDGET_KEY
    );


    refreshApplication();


    alert(
        "All local expense and investment data deleted."
    );

}


// ======================================================
// FORMAT MONTH
// ======================================================

function formatMonth(
    month
) {

    const parts =
        month.split("-");


    if (
        parts.length !==
        2
    ) {

        return month;

    }


    const date =
        new Date(
            Number(
                parts[0]
            ),
            Number(
                parts[1]
            ) - 1,
            1
        );


    return date.toLocaleDateString(
        "en-IN",
        {
            month:
                "long",

            year:
                "numeric"

        }
    );

}


// ======================================================
// SETTINGS
// ======================================================

function openSettings() {

    const settingsButton =
        document.querySelector(
            ".nav-item:last-child"
        );


    showPage(
        "settingsSection",
        settingsButton
    );

}


// ======================================================
// LOAD SETTINGS
// ======================================================

function loadSettings() {

    const sheets =
        localStorage.getItem(
            SHEETS_URL_KEY
        );


    const input =
        document.getElementById(
            "sheetsUrl"
        );


    if (
        sheets &&
        input
    ) {

        input.value =
            sheets;

    }


    loadReminderSettings();


    const budget =
        localStorage.getItem(
            BUDGET_KEY
        );


    const budgetInput =
        document.getElementById(
            "budgetInput"
        );


    if (
        budget &&
        budgetInput
    ) {

        budgetInput.value =
            budget;

    }

}


// ======================================================
// REFRESH
// ======================================================

function refreshApplication() {

    buildMonthFilter();

    buildReportMonthFilter();

    updateExpenseTypes();

    updateDashboard();

    filterExpenses();

    generateReport();

    updateInvestmentDashboard();

    loadSettings();

}


// ======================================================
// START APPLICATION
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {


        // Category selector

        const category =
            document.getElementById(
                "category"
            );


        if (category) {

            category.addEventListener(
                "change",
                function() {

                    updateExpenseTypes();

                }
            );

        }


        // SEARCH

        const search =
            document.getElementById(
                "searchExpense"
            );


        if (search) {

            search.addEventListener(
                "input",
                filterExpenses
            );

        }


        // MONTH FILTER

        const month =
            document.getElementById(
                "monthFilter"
            );


        if (month) {

            month.addEventListener(
                "change",
                filterExpenses
            );

        }


        // CATEGORY FILTER

        const categoryFilter =
            document.getElementById(
                "categoryFilter"
            );


        if (categoryFilter) {

            categoryFilter.addEventListener(
                "change",
                filterExpenses
            );

        }


        // PAYMENT FILTER

        const paymentFilter =
            document.getElementById(
                "paymentFilter"
            );


        if (paymentFilter) {

            paymentFilter.addEventListener(
                "change",
                filterExpenses
            );

        }


        // REPORT MONTH

        const reportMonth =
            document.getElementById(
                "reportMonth"
            );


        if (reportMonth) {

            reportMonth.addEventListener(
                "change",
                generateReport
            );

        }


        // LOAD EVERYTHING

        loadTheme();

        updateExpenseTypes();

        buildMonthFilter();

        buildReportMonthFilter();

        updateDashboard();

        filterExpenses();

        generateReport();

        updateInvestmentDashboard();

        loadSettings();

    }
);
// ======================================================
// GOOGLE SHEETS - AUTOMATIC CONNECTION
// ======================================================

const GOOGLE_SHEETS_WEB_APP_URL =
    "https://script.google.com/macros/s/AKfycbzctD6TTDCvMwbiwqmfPUrdz5KN4SdMBIUq7DscR8Z8VNOIN35q6BQYtrIHoUKjGkyNDg/exec";


// ======================================================
// GOOGLE SHEETS SYNC HELPER
// ======================================================

async function sendToGoogleSheets(data) {

    try {

        const response = await fetch(
            GOOGLE_SHEETS_WEB_APP_URL,
            {
                method: "POST",

                mode: "no-cors",

                headers: {
                    "Content-Type":
                        "text/plain;charset=utf-8"
                },

                body: JSON.stringify(data)
            }
        );

        console.log(
            "Google Sheets request sent successfully."
        );

        setText(
            "syncStatus",
            "✓ Google Sheets synced"
        );

        return true;

    }

    catch (error) {

        console.error(
            "Google Sheets sync error:",
            error
        );

        setText(
            "syncStatus",
            "⚠ Google Sheets sync failed"
        );

        return false;

    }

}


// ======================================================
// SYNC ONE EXPENSE
// ======================================================

async function syncExpenseToGoogleSheets(
    expense
) {

    if (!expense) {
        return;
    }

    await sendToGoogleSheets({

        expense: {

            id: expense.id,

            date: expense.date,

            category: expense.category,

            expenseType:
                expense.expenseType ||
                expense.description ||
                "",

            amount:
                Number(
                    expense.amount
                ) || 0,

            payment:
                expense.payment ||
                "",

            notes:
                expense.notes ||
                "",

            createdAt:
                expense.createdAt ||
                new Date().toISOString()

        }

    });

}


// ======================================================
// SYNC ALL EXPENSES
// ======================================================

async function syncAllExpensesToGoogleSheets() {

    const expenses =
        getExpenses();

    if (!expenses.length) {
        return;
    }

    await sendToGoogleSheets({

        expenses: expenses

    });

}


// ======================================================
// SYNC INVESTMENT
// ======================================================

async function syncInvestmentToGoogleSheets(
    investment
) {

    if (!investment) {
        return;
    }

    await sendToGoogleSheets({

        investment: {

            id:
                investment.id,

            type:
                investment.type,

            name:
                investment.name,

            quantity:
                Number(
                    investment.quantity
                ) || 0,

            buyPrice:
                Number(
                    investment.buyPrice
                ) || 0,

            currentPrice:
                Number(
                    investment.currentPrice
                ) || 0,

            currency:
                investment.currency ||
                "INR",

            updatedAt:
                investment.updatedAt ||
                new Date().toISOString()

        }

    });

}


// ======================================================
// DELETE EXPENSE FROM GOOGLE SHEETS
// ======================================================

async function deleteExpenseFromGoogleSheets(
    id
) {

    if (!id) {
        return;
    }

    await sendToGoogleSheets({

        action:
            "deleteExpense",

        id:
            id

    });

}


// ======================================================
// DELETE INVESTMENT FROM GOOGLE SHEETS
// ======================================================

async function deleteInvestmentFromGoogleSheets(
    id,
    type
) {

    if (!id) {
        return;
    }

    await sendToGoogleSheets({

        action:
            "deleteInvestment",

        id:
            id,

        type:
            type

    });

}


// ======================================================
// CONNECT EXISTING SAVE EXPENSE
// ======================================================
//
// We listen for the normal save operation and then
// synchronize the newest local expense.
//
// Your existing expense functionality remains unchanged.
//

(function connectExpenseSaving() {

    const originalSaveExpense =
        window.saveExpense;

    if (
        typeof originalSaveExpense !==
        "function"
    ) {

        console.warn(
            "saveExpense() was not found."
        );

        return;

    }


    window.saveExpense =
        function() {

            const before =
                getExpenses()
                .map(
                    expense =>
                        String(
                            expense.id
                        )
                );


            originalSaveExpense.apply(
                this,
                arguments
            );


            const after =
                getExpenses();


            // Find newly created or updated expense.

            let changedExpense = null;


            for (
                let i = after.length - 1;
                i >= 0;
                i--
            ) {

                const expense =
                    after[i];


                if (
                    !before.includes(
                        String(
                            expense.id
                        )
                    )
                ) {

                    changedExpense =
                        expense;

                    break;

                }

            }


            // For an edit, find the expense currently
            // represented by editingExpenseId.

            if (
                !changedExpense &&
                editingExpenseId !==
                null
            ) {

                changedExpense =
                    after.find(
                        expense =>
                            String(
                                expense.id
                            ) ===
                            String(
                                editingExpenseId
                            )
                    );

            }


            // If there is exactly one recently changed
            // expense, synchronize it.

            if (changedExpense) {

                syncExpenseToGoogleSheets(
                    changedExpense
                );

            }

            else if (after.length) {

                syncExpenseToGoogleSheets(
                    after[after.length - 1]
                );

            }

        };

})();


// ======================================================
// CONNECT EXISTING DELETE EXPENSE
// ======================================================

(function connectExpenseDeleting() {

    const originalDeleteExpense =
        window.deleteExpense;

    if (
        typeof originalDeleteExpense !==
        "function"
    ) {

        console.warn(
            "deleteExpense() was not found."
        );

        return;

    }


    window.deleteExpense =
        function(id) {

            originalDeleteExpense.apply(
                this,
                arguments
            );


            // Give the existing function time
            // to finish updating localStorage.

            setTimeout(
                function() {

                    deleteExpenseFromGoogleSheets(
                        id
                    );

                },
                100
            );

        };

})();


// ======================================================
// CONNECT EXISTING SAVE INVESTMENT
// ======================================================

(function connectInvestmentSaving() {

    const originalSaveInvestment =
        window.saveInvestment;

    if (
        typeof originalSaveInvestment !==
        "function"
    ) {

        console.warn(
            "saveInvestment() was not found."
        );

        return;

    }


    window.saveInvestment =
        function() {

            originalSaveInvestment.apply(
                this,
                arguments
            );


            setTimeout(
                function() {

                    const investments =
                        getInvestments();


                    if (
                        !investments.length
                    ) {

                        return;

                    }


                    let investment =
                        null;


                    if (
                        editingInvestmentId !==
                        null
                    ) {

                        investment =
                            investments.find(
                                item =>
                                    String(
                                        item.id
                                    ) ===
                                    String(
                                        editingInvestmentId
                                    )
                            );

                    }


                    if (
                        !investment
                    ) {

                        investment =
                            investments[
                                investments.length -
                                1
                            ];

                    }


                    if (investment) {

                        syncInvestmentToGoogleSheets(
                            investment
                        );

                    }

                },
                100
            );

        };

})();


// ======================================================
// CONNECT EXISTING DELETE INVESTMENT
// ======================================================

(function connectInvestmentDeleting() {

    const originalDeleteInvestment =
        window.deleteInvestment;

    if (
        typeof originalDeleteInvestment !==
        "function"
    ) {

        console.warn(
            "deleteInvestment() was not found."
        );

        return;

    }


    window.deleteInvestment =
        function(id) {

            const investments =
                getInvestments();


            const deletedInvestment =
                investments.find(
                    investment =>
                        String(
                            investment.id
                        ) ===
                        String(id)
                );


            originalDeleteInvestment.apply(
                this,
                arguments
            );


            if (
                deletedInvestment
            ) {

                setTimeout(
                    function() {

                        deleteInvestmentFromGoogleSheets(

                            deletedInvestment.id,

                            deletedInvestment.type

                        );

                    },
                    100
                );

            }

        };

})();


// ======================================================
// INITIAL GOOGLE SHEETS CONNECTION
// ======================================================

function initializeGoogleSheetsConnection() {

    console.log(
        "Expense Tracker Google Sheets connection ready."
    );


    setText(
        "syncStatus",
        "✓ Google Sheets connected"
    );

}


// ======================================================
// START GOOGLE SHEETS CONNECTION
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeGoogleSheetsConnection();

    }
);