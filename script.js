// Core Data Structures:
// 1. Min-Heap (sortByDueDate / moveDueHeap): Active borrowed books ordered by earliest due date first.
// 2. Overdue Queue (overdueQueue): FIFO queue of past-due books with P5/day penalty.
// 3. Priority Queue (sortPriorityQueue): Waiting requests for unavailable books (Faculty > Regular).

function getRealToday() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
}

function addDays(dateStr, days) {
    var parts = dateStr.split("-");
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    dt.setDate(dt.getDate() + days);
    var y = dt.getFullYear();
    var m = String(dt.getMonth() + 1).padStart(2, "0");
    var d = String(dt.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
}

function daysBetween(laterDateStr, earlierDateStr) {
    var p1 = laterDateStr.split("-");
    var p2 = earlierDateStr.split("-");
    var t1 = Date.UTC(Number(p1[0]), Number(p1[1]) - 1, Number(p1[2]));
    var t2 = Date.UTC(Number(p2[0]), Number(p2[1]) - 1, Number(p2[2]));
    return Math.floor((t1 - t2) / 86400000);
}

function getInitialBooks() {
    var base = getRealToday();
    return [
                {
            id: "B001",
            title: "Data Structures and Algorithms in C",
            author: "Reema Thareja",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B002",
            title: "Introduction to Algorithms",
            author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
            status: "Borrowed",
            student: "Lira Mae Aguilar",
            priority: "Regular",
            due: addDays(base, 2)
        },
        {
            id: "B003",
            title: "Data Structures and Algorithm Analysis in Java",
            author: "Mark Allen Weiss",
            status: "Borrowed",
            student: "Prof. Elena Reyes",
            priority: "Faculty",
            due: addDays(base, -3)
        },
        {
            id: "B004",
            title: "Computer Networking: A Top-Down Approach",
            author: "James F. Kurose, Keith W. Ross",
            status: "Borrowed",
            student: "Denver De Nava",
            priority: "Regular",
            due: addDays(base, 5)
        },
        {
            id: "B005",
            title: "Data Communications and Networking",
            author: "Behrouz A. Forouzan",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B006",
            title: "Computer Networks",
            author: "Andrew S. Tanenbaum, David J. Wetherall",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B007",
            title: "HTML and CSS: Design and Build Websites",
            author: "Jon Duckett",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B008",
            title: "Learning Web Design: A Beginner's Guide to HTML, CSS, JavaScript, and Web Graphics",
            author: "Jennifer Niederst Robbins",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B009",
            title: "Eloquent JavaScript: A Modern Introduction to Programming",
            author: "Marijn Haverbeke",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B010",
            title: "Enterprise Integration Patterns",
            author: "Gregor Hohpe, Bobby Woolf",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B011",
            title: "RESTful Web APIs",
            author: "Leonard Richardson, Mike Amundsen, Sam Ruby",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B012",
            title: "Designing Data-Intensive Applications",
            author: "Martin Kleppmann",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B013",
            title: "Environmental Science: Toward a Sustainable Future",
            author: "Richard T. Wright, Dorothy F. Boorse",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B014",
            title: "Living in the Environment",
            author: "G. Tyler Miller, Scott E. Spoolman",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B015",
            title: "Ethics: Theory and Contemporary Issues",
            author: "Barbara MacKinnon, Andrew Fiala",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B016",
            title: "Ethics for the Information Age",
            author: "Michael J. Quinn",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B017",
            title: "The Elements of Moral Philosophy",
            author: "James Rachels, Stuart Rachels",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B018",
            title: "José Rizal: Life, Works, and Writings of a Genius, Writer, Scientist, and National Hero",
            author: "Gregorio F. Zaide, Sonia M. Zaide",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B019",
            title: "Noli Me Tángere",
            author: "Dr. José Rizal",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B020",
            title: "The First Filipino: A Biography of José Rizal",
            author: "León Ma. Guerrero",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        }

    ];
}

function getInitialQueue() {
    return [
        {
            name: "Ralph Dominic Sorral",
            book: "Data Structures and Algorithm Analysis in Java",
            priority: "Regular",
            addedOrder: 1
        },
        {
            name: "Prof. Armando Cruz",
            book: "Data Structures and Algorithm Analysis in Java",
            priority: "Faculty",
            addedOrder: 2
        },
        {
            name: "Joy Nicole Trilles",
            book: "Introduction to Algorithms",
            priority: "Regular",
            addedOrder: 3
        }
    ];
}


var books = JSON.parse(localStorage.getItem("books")) || getInitialBooks();
var queue = JSON.parse(localStorage.getItem("queue")) || getInitialQueue();
var overdueQueue = JSON.parse(localStorage.getItem("overdueQueue")) || [];
var content = document.getElementById("pageContent");
var currentPage = "dashboard";
var penaltyPerDay = 5;
var returnedCount = Number(localStorage.getItem("returnedCount")) || 0;
var totalPenaltiesSettled = Number(localStorage.getItem("totalPenaltiesSettled")) || 0;
var simulatedDate = localStorage.getItem("simulatedDate") || "";
var recentLogs = JSON.parse(localStorage.getItem("recentLogs")) || [
    "Prof. Elena Reyes borrowed Data Structures and Algorithm Analysis in Java",
    "Lira Mae Aguilar borrowed Introduction to Algorithms",
    "Denver De Nava borrowed Computer Networking: A Top-Down Approach"
];

function currentDate() {
    return simulatedDate || getRealToday();
}

function addLog(text) {
    recentLogs.unshift(text);
    if (recentLogs.length > 6) {
        recentLogs.pop();
    }
}

function save() {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("queue", JSON.stringify(queue));
    localStorage.setItem("overdueQueue", JSON.stringify(overdueQueue));
    localStorage.setItem("returnedCount", returnedCount);
    localStorage.setItem("totalPenaltiesSettled", totalPenaltiesSettled);
    localStorage.setItem("recentLogs", JSON.stringify(recentLogs));
    if (simulatedDate) {
        localStorage.setItem("simulatedDate", simulatedDate);
    } else {
        localStorage.removeItem("simulatedDate");
    }
}

// ============================================================================
// MIN-HEAP (EARLIEST DUE DATE AT ROOT)
// ============================================================================
function dueTime(book) {
    if (!book.due) return Number.POSITIVE_INFINITY;
    var parts = book.due.split("-");
    return Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function moveDueHeap(heap, index, size) {
    var smallest = index;
    var left = 2 * index + 1;
    var right = 2 * index + 2;

    if (left < size && dueTime(heap[left]) < dueTime(heap[smallest])) {
        smallest = left;
    }
    if (right < size && dueTime(heap[right]) < dueTime(heap[smallest])) {
        smallest = right;
    }

    if (smallest !== index) {
        var temp = heap[index];
        heap[index] = heap[smallest];
        heap[smallest] = temp;
        moveDueHeap(heap, smallest, size);
    }
}

function sortByDueDate(list) {
    var heap = list.slice();
    for (var i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
        moveDueHeap(heap, i, heap.length);
    }

    var sorted = [];
    while (heap.length > 0) {
        sorted.push(heap[0]);
        var last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            moveDueHeap(heap, 0, heap.length);
        }
    }
    return sorted;
}

// ============================================================================
// OVERDUE QUEUE (FIFO FOR PAST-DUE BOOKS & P5/DAY PENALTY)
// ============================================================================
function updateOverdueBook() {
    var refDate = currentDate();
    var prevMap = {};
    overdueQueue.forEach(function (entry) {
        prevMap[entry.bookId] = entry;
    });

    var nextOverdueQueue = [];
    books.forEach(function (book) {
        if (book.status === "Borrowed" || book.status === "Overdue") {
            if (book.due && book.due < refDate) {
                book.status = "Overdue";
                var late = Math.max(0, daysBetween(refDate, book.due));
                var old = prevMap[book.id];
                nextOverdueQueue.push({
                    bookId: book.id,
                    title: book.title,
                    student: book.student,
                    priority: book.priority || "Regular",
                    due: book.due,
                    daysLate: late,
                    fine: late * penaltyPerDay,
                    enqueuedAt: old ? old.enqueuedAt : Date.now()
                });
            } else {
                book.status = "Borrowed";
            }
        }
    });

    nextOverdueQueue.sort(function (a, b) {
        return a.enqueuedAt - b.enqueuedAt;
    });
    overdueQueue = nextOverdueQueue;
    save();
}

function lateDays(book) {
    if (!book.due || book.status !== "Overdue") return 0;
    var diff = daysBetween(currentDate(), book.due);
    return diff > 0 ? diff : 0;
}

function fine(book) {
    return lateDays(book) * penaltyPerDay;
}

// ============================================================================
// PRIORITY QUEUE FOR WAITING LIST (FACULTY > REGULAR, THEN FIFO)
// ============================================================================
function sortPriorityQueue(list) {
    return list.slice().sort(function (a, b) {
        var pA = a.priority === "Faculty" ? 0 : 1;
        var pB = b.priority === "Faculty" ? 0 : 1;
        if (pA !== pB) return pA - pB;
        return (a.addedOrder || 0) - (b.addedOrder || 0);
    });
}

function total(status) {
    return books.filter(function (book) {
        return book.status === status;
    }).length;
}

function donutStyle(overdue) {
    var borrowed = total("Borrowed");
    var returned = returnedCount;
    var totalItems = borrowed + returned + overdue.length;

    if (!totalItems) {
        return "--donut-background: #dfe1ea";
    }

    var borrowedEnd = (borrowed / totalItems) * 100;
    var returnedEnd = borrowedEnd + (returned / totalItems) * 100;

    return (
        "--donut-background: conic-gradient(" +
        "#171a42 0 " +
        borrowedEnd +
        "%, " +
        "#e3bd2b " +
        borrowedEnd +
        "% " +
        returnedEnd +
        "%, " +
        "#d75c4d " +
        returnedEnd +
        "% 100%)"
    );
}

function message(text) {
    var box = document.getElementById("message");
    box.textContent = text;
    box.classList.add("show");
    clearTimeout(box._timer);
    box._timer = setTimeout(function () {
        box.classList.remove("show");
    }, 3400);
}

function dateToolbarHtml() {
    var activeDate = currentDate();
    return `
        <div class="date-controls">
            <span class="muted">Date: <b>${activeDate}</b>${simulatedDate ? " (Simulated)" : " (Today)"}</span>
            <input type="date" id="simDateInput" class="sim-date-input" value="${activeDate}" />
            <button type="button" id="applySimDate" class="small-button">Set Date</button>
            ${simulatedDate ? `<button type="button" id="clearSimDate" class="small-button">Reset Date</button>` : ""}
        </div>
    `;
}

function bindDateToolbar() {
    var applyBtn = document.getElementById("applySimDate");
    if (applyBtn) {
        applyBtn.onclick = function () {
            var chosen = document.getElementById("simDateInput").value;
            if (!chosen) return;
            simulatedDate = chosen === getRealToday() ? "" : chosen;
            updateOverdueBook();
            addLog("Evaluated loans for date " + currentDate());
            save();
            message("Evaluation date updated to " + currentDate() + ".");
            openPage(currentPage);
        };
    }

    var clearBtn = document.getElementById("clearSimDate");
    if (clearBtn) {
        clearBtn.onclick = function () {
            simulatedDate = "";
            updateOverdueBook();
            save();
            message("Reverted to real system date (" + getRealToday() + ").");
            openPage(currentPage);
        };
    }
}

function openPage(page) {
    currentPage = page;
    document.getElementById("pageName").textContent = page;
    document.querySelectorAll("[data-page]").forEach(function (button) {
        button.classList.toggle("active", button.dataset.page === page);
    });

    updateOverdueBook();

    if (page === "dashboard") dashboard();
    if (page === "books") bookList();
    if (page === "borrow") borrowForm();
    if (page === "returns") returnsPage();
    if (page === "queue") queuePage();
    if (page === "reports") reportsPage();
}

function dashboard() {
    var activeBorrowed = sortByDueDate(books.filter(function (book) {
        return book.status === "Borrowed" || book.status === "Overdue";
    }));
    var overdue = overdueQueue.slice();
    var totalPendingFine = overdue.reduce(function (sum, item) {
        return sum + item.fine;
    }, 0);

    content.innerHTML = `
    <div class="heading">
        <div>
            <h1>Admin Dashboard</h1>
        </div>
        ${dateToolbarHtml()}
    </div>

    <div class="cards">
        <div class="card"><p>Books Available</p><strong>${total("Available")}</strong><small>In the library</small></div>
        <div class="card"><p>Borrowed Books</p><strong>${total("Borrowed")}</strong><small>Active (on time)</small></div>
        <div class="card"><p>Returned Books</p><strong>${returnedCount}</strong><small>Completed returns</small></div>
        <div class="card"><p>Overdue Books</p><strong>${overdue.length}</strong><small>₱${totalPendingFine} pending fine (₱5/day)</small></div>
    </div>

    <div class="dashboard-grid">
        <div class="panel">
            <h2>Recent Activity</h2>
            ${recentLogs.map(function (entry) {
                return `<p class="activity"><span>${entry}</span></p>`;
            }).join("")}
        </div>
        <div class="panel">
            <h2>Circulation Report</h2>
            <div class="donut"
                style="${donutStyle(overdue)}" role="img"
                aria-label="Circulation report: ${total("Borrowed")} borrowed, ${returnedCount} returned, ${overdue.length} overdue">
            </div>
            <div class="legend">
                <p>Borrowed <b>${total("Borrowed")}</b></p>
                <p>Returned <b>${returnedCount}</b></p>
                <p>Overdue <b>${overdue.length}</b></p>
            </div>
        </div>
    </div>

    <div class="panel bottom-panel">
        <h2>Active Borrowed Records (Min-Heap: Earliest Due Date First)</h2>
        ${activeBorrowed.length ? activeHeapRows(activeBorrowed) : "<p class='muted'>No active borrowed or overdue books.</p>"}
    </div>
    `;
    bindDateToolbar();
    returnButtons();
}

function activeHeapRows(list) {
    return `
        <div class="table-box">
            <table>
                <tr><th>Heap #</th><th>Book</th><th>Borrower</th><th>Priority</th><th>Due Date</th><th>Status / Fine</th><th>Action</th></tr>
                ${list.map(function (book, idx) {
                    var amount = fine(book);
                    var badgeClass = book.priority === "Faculty" ? "faculty-badge" : "regular-badge";
                    return `<tr>
                    <td>#${idx + 1}</td>
                    <td><strong>${book.title}</strong><br><small>${book.id}</small></td>
                    <td>${book.student}</td>
                    <td><span class="status ${badgeClass}">${book.priority || "Regular"}</span></td>
                    <td>${book.due}</td>
                    <td>
                        <span class="status ${book.status.toLowerCase()}">
                            ${book.status}${book.status === "Overdue" ? " · " + lateDays(book) + "d (₱" + amount + ")" : ""}
                        </span>
                    </td>
                    <td><button class="small-button return" data-id="${book.id}">Return</button></td>
                </tr>`;
                }).join("")}
            </table>
        </div>
    `;
}

// ============================================================================
// BOOKS CATALOG & SEARCH BY TITLE OR ID (NO UGLY PROMPT ADDING)
// ============================================================================
var bookSearchTerm = "";

function bookList() {
    var search = bookSearchTerm.toLowerCase();
    var result = books.filter(function (book) {
        return (
            book.id.toLowerCase().includes(search) ||
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search)
        );
    });

    content.innerHTML = `
    <div class="heading">
        <div>
            <h1>Books</h1>
            <p>All registered library books</p>
        </div>
        <div class="date-controls">
            <input
                id="searchBox"
                type="search"
                value="${bookSearchTerm.replace(/"/g, "&quot;")}"
                placeholder="Search by ID, title, or author..."
                style="width: 260px; min-height: 36px; padding: 6px 12px; font-size: 13px;"
            />
            <span class="muted">${result.length} of ${books.length} books shown</span>
        </div>
    </div>
    <div class="panel table-box">
        <table>
            <tr><th>ID</th><th>Title</th><th>Author</th><th>Status</th><th>Borrower &amp; Due Date</th><th>Action</th></tr>
            ${result.map(function (book) {
                return `<tr>
                <td><strong>${book.id}</strong></td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td><span class="status ${book.status.toLowerCase()}">${book.status}</span></td>
                <td>${book.student ? `${book.student} (${book.priority || "Regular"})` : "-"}${book.due ? `<br><small>Due: ${book.due}${book.status === "Overdue" ? " · ₱" + fine(book) : ""}</small>` : ""}</td>
                <td>${book.status === "Available"
                    ? `<button class="small-button go-borrow" data-id="${book.id}">Borrow</button>`
                    : `<button class="small-button return" data-id="${book.id}">Return</button>`}</td>
                </tr>`;
            }).join("")}
        </table>
    </div>
    `;

    var searchInput = document.getElementById("searchBox");
    if (searchInput) {
        searchInput.focus();
        searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
        searchInput.oninput = function () {
            bookSearchTerm = searchInput.value;
            bookList();
        };
    }

    document.querySelectorAll(".go-borrow").forEach(function (btn) {
        btn.onclick = function () {
            openPage("borrow");
            var chosen = books.find(function (b) { return b.id === btn.dataset.id; });
            var borrowInput = document.getElementById("bookSearchInput");
            if (chosen && borrowInput) {
                borrowInput.value = chosen.id + " - " + chosen.title;
                borrowInput.dispatchEvent(new Event("input"));
            }
        };
    });

    returnButtons();
}


// ============================================================================
// UNIFIED BORROW & WAITLIST TRANSACTION (MERGED FLOW)
// - Available book -> Borrow now (Due = Today + 7 days -> Min-Heap)
// - Unavailable book -> Enqueue in Priority Waiting List (Faculty > Regular)
// ============================================================================
function borrowForm() {
    content.innerHTML = `
        <div class="heading">
            <div>
                <h1>Borrow Book</h1>
            </div>
            ${dateToolbarHtml()}
        </div>
        <div class="panel form-panel">
            <form id="borrowForm">
                <label for="bookSearchInput">Book Title or ID</label>
                <input
                    id="bookSearchInput"
                    list="booksDatalist"
                    placeholder="Type book title or ID (e.g., B001 or Algorithms)..."
                    autocomplete="off"
                    required
                />
                <datalist id="booksDatalist">
                    ${books.map(function (book) {
                        return `<option value="${book.id} - ${book.title}"></option>`;

                    }).join("")}
                </datalist>
                <input type="hidden" id="borrowBook" />

                <label for="studentName">Borrower's Name</label>
                <input id="studentName" placeholder="Enter borrower's full name" required>

                <label for="borrowerPriority">Borrower Priority</label>
                <select id="borrowerPriority">
                    <option value="Regular">Regular (Student)</option>
                    <option value="Faculty">Faculty</option>
                </select>

                <button class="button" id="borrowSubmitBtn" type="submit">Submit Request</button>
            </form>
        </div>
    `;
    bindDateToolbar();

    var searchInput = document.getElementById("bookSearchInput");
    var hiddenId = document.getElementById("borrowBook");
    var submitBtn = document.getElementById("borrowSubmitBtn");

    function syncSelectedBook() {
        var val = searchInput.value.trim().toLowerCase();
        var matched = books.find(function (b) {
            var formatted = (b.id + " - " + b.title).toLowerCase();

            return (
                formatted === val ||
                b.id.toLowerCase() === val ||
                b.title.toLowerCase() === val ||
                (val.length >= 3 && b.title.toLowerCase().includes(val))
            );
        });

        if (matched) {
            hiddenId.value = matched.id;
            submitBtn.textContent = matched.status === "Available"
                ? "Borrow Book (Due in 7 Days)"
                : "Add to Priority Waiting List";
        } else {
            hiddenId.value = "";
            submitBtn.textContent = "Submit Request";
        }
    }

    searchInput.oninput = syncSelectedBook;
    searchInput.onchange = syncSelectedBook;

    var form = document.getElementById("borrowForm");
    if (form) form.onsubmit = borrow;
}


function borrow(event) {
    event.preventDefault();
    var book = books.find(function (item) {
        return item.id === document.getElementById("borrowBook").value;
    });
    if (!book) return message("Selected book not found.");

    var borrowerName = document.getElementById("studentName").value.trim();
    var priority = document.getElementById("borrowerPriority").value;
    if (!borrowerName) return;

    if (book.status === "Available") {
        var due = addDays(currentDate(), 7);
        book.status = "Borrowed";
        book.student = borrowerName;
        book.priority = priority;
        book.due = due;

        addLog(borrowerName + " (" + priority + ") borrowed " + book.title + " — Due " + due);
        updateOverdueBook();
        save();
        message('Borrowed "' + book.title + '" — Due on ' + due + '.');
        openPage("dashboard");
    } else {
        var maxOrder = queue.reduce(function (m, q) {
            return (q.addedOrder || 0) > m ? (q.addedOrder || 0) : m;
        }, 0);
        queue.push({
            name: borrowerName,
            book: book.title,
            priority: priority,
            addedOrder: maxOrder + 1
        });
        addLog(borrowerName + " (" + priority + ") queued for unavailable book " + book.title);
        save();
        message('"' + book.title + '" is ' + book.status + '. Added ' + borrowerName + ' (' + priority + ') to Waiting List.');
        openPage("queue");
    }
}

// ============================================================================
// RETURNS & OVERDUE QUEUE SETTLEMENT + PRIORITY QUEUE DEQUEUE CHECK
// ============================================================================
function returnsPage() {
    var borrowed = sortByDueDate(books.filter(function (book) {
        return book.status !== "Available";
    }));

    content.innerHTML = `
        <div class="heading">
            <div><h1>Returns &amp; Overdue Queue</h1></div>
            ${dateToolbarHtml()}
        </div>
        <div class="panel table-box">
            <table>
                <tr><th>Book</th><th>Borrower</th><th>Priority</th><th>Due Date</th><th>Late / Fine (₱5/day)</th><th>Next Waiting (Faculty &gt; Regular)</th><th>Action</th></tr>
                ${borrowed.map(function (book) {
                    var days = lateDays(book);
                    var amount = fine(book);
                    var nextWait = sortPriorityQueue(queue).find(function (q) {
                        return q.book.toLowerCase() === book.title.toLowerCase();
                    });
                    var badgeClass = book.priority === "Faculty" ? "faculty-badge" : "regular-badge";
                    return `<tr>
                    <td><strong>${book.title}</strong><br><small>${book.id}</small></td>
                    <td>${book.student}</td>
                    <td><span class="status ${badgeClass}">${book.priority || "Regular"}</span></td>
                    <td>${book.due}</td>
                    <td>
                        <span class="status ${book.status.toLowerCase()}">
                            ${book.status === "Overdue" ? days + " day(s) · ₱" + amount : "On Time · ₱0"}
                        </span>
                    </td>
                    <td>${nextWait ? `<strong>${nextWait.name}</strong> <small>(${nextWait.priority})</small>` : "<span class='muted'>None</span>"}</td>
                    <td><button class="small-button return" data-id="${book.id}">Return &amp; Settle</button></td>
                    </tr>`;
                }).join("") || `<tr><td colspan="7" class="muted">No borrowed or overdue books to return.</td></tr>`}
            </table>
        </div>
    `;
    bindDateToolbar();
    returnButtons();
}

function returnButtons() {
    document.querySelectorAll(".return").forEach(function (button) {
        button.onclick = function () {
            var book = books.find(function (item) {
                return item.id === button.dataset.id;
            });
            if (!book) return;

            updateOverdueBook();
            var amount = fine(book);
            var prevBorrower = book.student;
            var bookTitle = book.title;

            // Remove from active heap / overdue queue and mark Available
            book.status = "Available";
            book.student = "";
            book.priority = "";
            book.due = "";
            overdueQueue = overdueQueue.filter(function (o) {
                return o.bookId !== book.id;
            });

            returnedCount++;
            totalPenaltiesSettled += amount;

            // Check Priority Queue for next waiting borrower (Faculty > Regular)
            var orderedQueue = sortPriorityQueue(queue);
            var nextIdx = orderedQueue.findIndex(function (q) {
                return q.book.toLowerCase() === bookTitle.toLowerCase();
            });

            var nextBorrowerMsg = "";
            if (nextIdx !== -1) {
                var nextItem = orderedQueue[nextIdx];
                nextBorrowerMsg = " Next in Priority Queue: " + nextItem.name + " (" + nextItem.priority + ").";
                // Remove dequeued borrower from waiting queue
                queue = queue.filter(function (q) {
                    return !(q.name === nextItem.name && q.book === nextItem.book && q.addedOrder === nextItem.addedOrder);
                });
            }

            addLog(
                prevBorrower + " returned " + bookTitle +
                (amount ? " (Settled ₱" + amount + " fine)" : " (On time)") +
                nextBorrowerMsg
            );
            save();

            var summaryText = amount > 0
                ? 'Returned "' + bookTitle + '" — Overdue penalty settled: ₱' + amount + '.' + nextBorrowerMsg
                : 'Returned "' + bookTitle + '" — Book is now Available.' + nextBorrowerMsg;

            message(summaryText);
            openPage(currentPage);
        };
    });
}

// ============================================================================
// WAITING LIST (PRIORITY QUEUE VIEW — REQUESTS ENTER VIA BORROW BOOK)
// ============================================================================
function queuePage() {
    var prioritized = sortPriorityQueue(queue);

    content.innerHTML = `
        <div class="heading">
            <div>
                <h1>Waiting List</h1>
            </div>
            <button class="button" id="goBorrowFromQueue" type="button">+ New Borrow / Waitlist Request</button>
        </div>

        <div class="panel table-box">
            <h2>Prioritized Waiting Queue (${prioritized.length})</h2>
            <table>
                <tr><th>Order</th><th>Borrower</th><th>Requested Book</th><th>Priority</th><th>Action</th></tr>
                ${prioritized.map(function (item, index) {
                    var badgeClass = item.priority === "Faculty" ? "faculty-badge" : "regular-badge";
                    return `<tr>
                    <td><strong>#${index + 1}</strong></td>
                    <td>${item.name}</td>
                    <td>${item.book}</td>
                    <td><span class="status ${badgeClass}">${item.priority}</span></td>
                    <td><button class="small-button remove-queue" data-order="${item.addedOrder}">Remove</button></td>
                    </tr>`;
                }).join("") || `<tr><td colspan="5" class="muted">No borrowers on the waiting list.</td></tr>`}
            </table>
        </div>
    `; 

    var goBtn = document.getElementById("goBorrowFromQueue");
    if (goBtn) {
        goBtn.onclick = function () {
            openPage("borrow");
        };
    }

    removeQueueButtons();
}

function removeQueueButtons() {
    document.querySelectorAll(".remove-queue").forEach(function (button) {
        button.onclick = function () {
            var orderVal = Number(button.dataset.order);
            var idx = queue.findIndex(function (q) {
                return Number(q.addedOrder) === orderVal;
            });
            if (idx === -1) return;
            var removed = queue[idx];
            queue.splice(idx, 1);
            save();
            message(removed.name + " removed from the waiting list.");
            queuePage();
        };
    });
}

// ============================================================================
// CIRCULATION SUMMARY REPORT
// ============================================================================
function reportsPage() {
    var activeBorrowedCount = total("Borrowed") + total("Overdue");
    var pendingFines = overdueQueue.reduce(function (sum, item) {
        return sum + item.fine;
    }, 0);

    content.innerHTML = `
        <div class="heading">
            <div><h1>Reports</h1></div>
            ${dateToolbarHtml()}
        </div>
        <div class="cards">
            <div class="card"><p>Active Borrowed Books</p><strong>${activeBorrowedCount}</strong><small>${total("Borrowed")} on time · ${total("Overdue")} overdue</small></div>
            <div class="card"><p>Overdue Items</p><strong>${overdueQueue.length}</strong><small>₱${pendingFines} pending fine</small></div>
            <div class="card"><p>Waiting List Requests</p><strong>${queue.length}</strong><small>${queue.filter(function (q) { return q.priority === "Faculty"; }).length} Faculty · ${queue.filter(function (q) { return q.priority === "Regular"; }).length} Regular</small></div>
            <div class="card"><p>Total Penalties</p><strong>₱${pendingFines + totalPenaltiesSettled}</strong><small>₱${pendingFines} pending · ₱${totalPenaltiesSettled} settled</small></div>
        </div>
    `;
    bindDateToolbar();
}

// ============================================================================
// LOGIN, NAVIGATION, SEARCH, RESET & LOGOUT
// ============================================================================
document.getElementById("loginForm").onsubmit = function (event) {
    event.preventDefault();
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email === "lira@libreturn.com" && password === "lira123") {
        localStorage.setItem("isLoggedIn", "true");
        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("appPage").classList.remove("hidden");
        openPage("dashboard");
    } else {
        document.getElementById("loginMessage").textContent = "Wrong login details.";
    }
};

document.querySelectorAll("[data-page]").forEach(function (button) {
    button.onclick = function () {
        openPage(button.dataset.page);
    };
});

document.getElementById("resetDataButton").onclick = function () {
    localStorage.clear();
    localStorage.setItem("isLoggedIn", "true");
    simulatedDate = "";
    books = getInitialBooks();
    queue = getInitialQueue();
    overdueQueue = [];
    returnedCount = 0;
    totalPenaltiesSettled = 0;
        recentLogs = [
        "Reset to default library catalog and queues",
        "Prof. Elena Reyes borrowed Data Structures and Algorithm Analysis in Java",
        "Lira Mae Aguilar borrowed Introduction to Algorithms"
    ];

    updateOverdueBook();
    save();
    message("Default library data restored.");
    openPage(currentPage);
};

document.getElementById("logoutButton").onclick = function () {
    localStorage.removeItem("isLoggedIn");
    document.getElementById("appPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
};

if (localStorage.getItem("isLoggedIn") === "true") {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("appPage").classList.remove("hidden");
    openPage(localStorage.getItem("lastPage") || "dashboard");
}

