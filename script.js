/* ========================================
   ONLINE NOTES & STUDY MATERIALS
   JavaScript - Interactivity & Functionality
   ======================================== */

// ========== SUBJECT NOTES DATA ==========
// Complete study materials for each subject
const subjectsData = {
    html: {
        title: 'HTML - HyperText Markup Language',
        introduction: 'HTML is the standard markup language for creating web pages. It provides the structure and content of websites using a system of tags and elements.',
        topics: {
            'What is HTML?': {
                content: `
                    <p><strong>HTML (HyperText Markup Language)</strong> is used to create web pages. It defines the structure and content of a webpage using semantic markup.</p>
                    <p><strong>Key Points:</strong></p>
                    <ul>
                        <li>HTML provides the skeleton/structure of websites</li>
                        <li>It uses tags enclosed in angle brackets: &lt;tagname&gt;</li>
                        <li>HTML works alongside CSS for styling and JavaScript for interactivity</li>
                        <li>HTML5 is the latest version (released 2014)</li>
                    </ul>
                `
            },
            'Basic HTML Structure': {
                content: `
                    <p>Every HTML document follows a basic structure:</p>
                    <div class="code-block">
&lt;!DOCTYPE html&gt;<br>
&lt;html lang="en"&gt;<br>
&nbsp;&nbsp;&lt;head&gt;<br>
&nbsp;&nbsp;&nbsp;&nbsp;&lt;meta charset="UTF-8"&gt;<br>
&nbsp;&nbsp;&nbsp;&nbsp;&lt;title&gt;Page Title&lt;/title&gt;<br>
&nbsp;&nbsp;&lt;/head&gt;<br>
&nbsp;&nbsp;&lt;body&gt;<br>
&nbsp;&nbsp;&nbsp;&nbsp;&lt;!-- Content goes here --&gt;<br>
&nbsp;&nbsp;&lt;/body&gt;<br>
&lt;/html&gt;
                    </div>
                    <ul>
                        <li><strong>&lt;!DOCTYPE html&gt;</strong> - Declares the document type</li>
                        <li><strong>&lt;html&gt;</strong> - Root element</li>
                        <li><strong>&lt;head&gt;</strong> - Contains metadata and title</li>
                        <li><strong>&lt;body&gt;</strong> - Contains visible content</li>
                    </ul>
                `
            },
            'Important HTML Tags': {
                content: `
                    <p>Common HTML tags and their purposes:</p>
                    <table>
                        <tr>
                            <th>Tag</th>
                            <th>Purpose</th>
                            <th>Example</th>
                        </tr>
                        <tr>
                            <td>&lt;h1&gt; to &lt;h6&gt;</td>
                            <td>Headings (h1 is largest)</td>
                            <td>&lt;h1&gt;Main Title&lt;/h1&gt;</td>
                        </tr>
                        <tr>
                            <td>&lt;p&gt;</td>
                            <td>Paragraph text</td>
                            <td>&lt;p&gt;Text content&lt;/p&gt;</td>
                        </tr>
                        <tr>
                            <td>&lt;a&gt;</td>
                            <td>Hyperlink</td>
                            <td>&lt;a href="url"&gt;Link&lt;/a&gt;</td>
                        </tr>
                        <tr>
                            <td>&lt;img&gt;</td>
                            <td>Image</td>
                            <td>&lt;img src="image.jpg"&gt;</td>
                        </tr>
                        <tr>
                            <td>&lt;ul&gt; &lt;li&gt;</td>
                            <td>Unordered list</td>
                            <td>&lt;ul&gt;&lt;li&gt;Item&lt;/li&gt;&lt;/ul&gt;</td>
                        </tr>
                        <tr>
                            <td>&lt;div&gt;</td>
                            <td>Container/block element</td>
                            <td>&lt;div&gt;Content&lt;/div&gt;</td>
                        </tr>
                    </table>
                `
            },
            'Forms in HTML': {
                content: `
                    <p>HTML forms are used to collect user input:</p>
                    <div class="code-block">
&lt;form&gt;<br>
&nbsp;&nbsp;&lt;label&gt;Name:&lt;/label&gt;<br>
&nbsp;&nbsp;&lt;input type="text" name="name"&gt;<br>
<br>
&nbsp;&nbsp;&lt;label&gt;Email:&lt;/label&gt;<br>
&nbsp;&nbsp;&lt;input type="email" name="email"&gt;<br>
<br>
&nbsp;&nbsp;&lt;button type="submit"&gt;Submit&lt;/button&gt;<br>
&lt;/form&gt;
                    </div>
                    <ul>
                        <li><strong>&lt;input&gt;</strong> - Various input types (text, email, password, checkbox, radio, etc.)</li>
                        <li><strong>&lt;textarea&gt;</strong> - Multi-line text input</li>
                        <li><strong>&lt;select&gt;</strong> - Dropdown list</li>
                        <li><strong>&lt;button&gt;</strong> - Clickable button</li>
                    </ul>
                `
            },
            'Semantic HTML5 Elements': {
                content: `
                    <p>HTML5 introduced semantic elements that clearly describe their meaning:</p>
                    <ul>
                        <li><strong>&lt;header&gt;</strong> - Header section of page</li>
                        <li><strong>&lt;nav&gt;</strong> - Navigation links</li>
                        <li><strong>&lt;main&gt;</strong> - Main content of page</li>
                        <li><strong>&lt;article&gt;</strong> - Self-contained content</li>
                        <li><strong>&lt;section&gt;</strong> - Thematic grouping</li>
                        <li><strong>&lt;aside&gt;</strong> - Sidebar content</li>
                        <li><strong>&lt;footer&gt;</strong> - Footer section</li>
                    </ul>
                    <p><strong>Benefits:</strong> Better structure, improved SEO, better accessibility, cleaner code</p>
                `
            }
        }
    },

    css: {
        title: 'CSS - Cascading Style Sheets',
        introduction: 'CSS is used to style and layout web pages. It controls colors, fonts, spacing, positioning, and responsive design of web elements.',
        topics: {
            'What is CSS?': {
                content: `
                    <p><strong>CSS (Cascading Style Sheets)</strong> is used to style HTML elements. It separates content (HTML) from presentation (CSS).</p>
                    <p><strong>Ways to Add CSS:</strong></p>
                    <ul>
                        <li><strong>Inline:</strong> &lt;p style="color: red;"&gt;Text&lt;/p&gt;</li>
                        <li><strong>Internal:</strong> &lt;style&gt; tags in &lt;head&gt;</li>
                        <li><strong>External:</strong> Separate .css file (Best Practice)</li>
                    </ul>
                    <p><strong>CSS Syntax:</strong></p>
                    <div class="code-block">
selector {<br>
&nbsp;&nbsp;property: value;<br>
&nbsp;&nbsp;property: value;<br>
}
                    </div>
                `
            },
            'Selectors and Properties': {
                content: `
                    <p><strong>CSS Selectors:</strong> Patterns used to select HTML elements</p>
                    <table>
                        <tr>
                            <th>Selector Type</th>
                            <th>Example</th>
                            <th>Selects</th>
                        </tr>
                        <tr>
                            <td>Element</td>
                            <td>p { }</td>
                            <td>All &lt;p&gt; elements</td>
                        </tr>
                        <tr>
                            <td>Class</td>
                            <td>.classname { }</td>
                            <td>All elements with class="classname"</td>
                        </tr>
                        <tr>
                            <td>ID</td>
                            <td>#idname { }</td>
                            <td>Element with id="idname"</td>
                        </tr>
                        <tr>
                            <td>Universal</td>
                            <td>* { }</td>
                            <td>All elements</td>
                        </tr>
                        <tr>
                            <td>Attribute</td>
                            <td>[type="text"] { }</td>
                            <td>Elements with attribute</td>
                        </tr>
                    </table>
                    <p><strong>Common Properties:</strong> color, background-color, font-size, padding, margin, border, width, height, display</p>
                `
            },
            'Box Model': {
                content: `
                    <p>The CSS Box Model consists of four layers:</p>
                    <ul>
                        <li><strong>Content:</strong> The actual content (text, images)</li>
                        <li><strong>Padding:</strong> Space inside the border, around content</li>
                        <li><strong>Border:</strong> The edge around padding</li>
                        <li><strong>Margin:</strong> Space outside the border</li>
                    </ul>
                    <div class="code-block">
.box {<br>
&nbsp;&nbsp;width: 300px;<br>
&nbsp;&nbsp;padding: 20px;<br>
&nbsp;&nbsp;border: 2px solid black;<br>
&nbsp;&nbsp;margin: 30px;<br>
}
                    </div>
                    <p><strong>Total Width:</strong> width + padding + border + margin = 300 + 40 + 4 + 60 = 404px</p>
                `
            },
            'Flexbox & Grid': {
                content: `
                    <p><strong>Flexbox:</strong> One-dimensional layout (rows or columns)</p>
                    <div class="code-block">
.container {<br>
&nbsp;&nbsp;display: flex;<br>
&nbsp;&nbsp;justify-content: center; /* horizontal align */<br>
&nbsp;&nbsp;align-items: center; /* vertical align */<br>
&nbsp;&nbsp;gap: 20px; /* space between items */<br>
}
                    </div>
                    <p><strong>CSS Grid:</strong> Two-dimensional layout (rows and columns)</p>
                    <div class="code-block">
.grid {<br>
&nbsp;&nbsp;display: grid;<br>
&nbsp;&nbsp;grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */<br>
&nbsp;&nbsp;grid-gap: 20px;<br>
}
                    </div>
                `
            },
            'Responsive Design': {
                content: `
                    <p><strong>Media Queries:</strong> Apply CSS rules based on screen size</p>
                    <div class="code-block">
@media (max-width: 768px) {<br>
&nbsp;&nbsp;.container {<br>
&nbsp;&nbsp;&nbsp;&nbsp;display: flex;<br>
&nbsp;&nbsp;&nbsp;&nbsp;flex-direction: column;<br>
&nbsp;&nbsp;}<br>
}
                    </div>
                    <p><strong>Common Breakpoints:</strong></p>
                    <ul>
                        <li>Mobile: 320px - 480px</li>
                        <li>Tablet: 481px - 768px</li>
                        <li>Desktop: 769px and above</li>
                    </ul>
                    <p><strong>Mobile-First Approach:</strong> Design for mobile first, then add features for larger screens</p>
                `
            }
        }
    },

    python: {
        title: 'Python - Programming Language',
        introduction: 'Python is a high-level, interpreted programming language known for its simplicity and readability. It\'s widely used in web development, data science, AI, and automation.',
        topics: {
            'Python Basics': {
                content: `
                    <p><strong>Python</strong> is a general-purpose programming language created by Guido van Rossum in 1991.</p>
                    <p><strong>Key Features:</strong></p>
                    <ul>
                        <li>Simple and readable syntax (uses indentation)</li>
                        <li>Dynamically typed (no need to declare variable types)</li>
                        <li>Interpreted language (runs line by line)</li>
                        <li>Large standard library</li>
                        <li>Cross-platform (Windows, Mac, Linux)</li>
                    </ul>
                    <p><strong>Running Python:</strong> Requires Python installed, then run: python filename.py</p>
                `
            },
            'Variables and Data Types': {
                content: `
                    <p><strong>Variables:</strong> Containers for storing data values</p>
                    <div class="code-block">
# Variables (no type declaration needed)<br>
name = "John"<br>
age = 25<br>
height = 5.9<br>
is_student = True<br>
<br>
# Printing variables<br>
print(name)  # Output: John<br>
print(type(age))  # Output: &lt;class 'int'&gt;
                    </div>
                    <p><strong>Data Types:</strong></p>
                    <ul>
                        <li><strong>int:</strong> Integers (25, -10, 0)</li>
                        <li><strong>float:</strong> Decimal numbers (3.14, -2.5)</li>
                        <li><strong>str:</strong> Text ("Hello", 'World')</li>
                        <li><strong>bool:</strong> True or False</li>
                        <li><strong>list:</strong> Ordered collection [1, 2, 3]</li>
                        <li><strong>dict:</strong> Key-value pairs {"name": "John"}</li>
                    </ul>
                `
            },
            'Control Flow': {
                content: `
                    <p><strong>If-Else Statements:</strong> Make decisions based on conditions</p>
                    <div class="code-block">
age = 20<br>
<br>
if age >= 18:<br>
&nbsp;&nbsp;print("Adult")<br>
elif age >= 13:<br>
&nbsp;&nbsp;print("Teenager")<br>
else:<br>
&nbsp;&nbsp;print("Child")
                    </div>
                    <p><strong>Loops:</strong> Repeat code multiple times</p>
                    <div class="code-block">
# For loop<br>
for i in range(5):  # 0, 1, 2, 3, 4<br>
&nbsp;&nbsp;print(i)<br>
<br>
# While loop<br>
count = 0<br>
while count &lt; 5:<br>
&nbsp;&nbsp;print(count)<br>
&nbsp;&nbsp;count += 1
                    </div>
                `
            },
            'Functions': {
                content: `
                    <p><strong>Functions:</strong> Reusable blocks of code</p>
                    <div class="code-block">
def greet(name):<br>
&nbsp;&nbsp;"""This function greets someone""" <br>
&nbsp;&nbsp;return f"Hello, {name}!"<br>
<br>
# Calling function<br>
result = greet("Alice")<br>
print(result)  # Output: Hello, Alice!
                    </div>
                    <p><strong>Function Characteristics:</strong></p>
                    <ul>
                        <li>Defined with <strong>def</strong> keyword</li>
                        <li>Can take parameters (inputs)</li>
                        <li>Can return values (outputs)</li>
                        <li>Helps organize code and reduce repetition</li>
                    </ul>
                `
            },
            'Lists and Dictionaries': {
                content: `
                    <p><strong>Lists:</strong> Ordered, mutable collections</p>
                    <div class="code-block">
fruits = ["apple", "banana", "cherry"]<br>
print(fruits[0])  # Output: apple<br>
fruits.append("orange")  # Add item<br>
fruits.remove("banana")  # Remove item<br>
print(len(fruits))  # Output: 3
                    </div>
                    <p><strong>Dictionaries:</strong> Key-value pairs</p>
                    <div class="code-block">
student = {<br>
&nbsp;&nbsp;"name": "John",<br>
&nbsp;&nbsp;"age": 20,<br>
&nbsp;&nbsp;"grade": "A"<br>
}<br>
<br>
print(student["name"])  # Output: John<br>
student["age"] = 21  # Update value
                    </div>
                `
            }
        }
    },

    sql: {
        title: 'SQL - Structured Query Language',
        introduction: 'SQL is used to manage and query databases. It allows you to create, read, update, and delete data in databases like MySQL, PostgreSQL, and SQLite.',
        topics: {
            'What is SQL?': {
                content: `
                    <p><strong>SQL (Structured Query Language)</strong> is a standard language for managing and querying relational databases.</p>
                    <p><strong>Key Concepts:</strong></p>
                    <ul>
                        <li><strong>Database:</strong> Collection of organized data</li>
                        <li><strong>Table:</strong> Collection of related data in rows and columns</li>
                        <li><strong>Row:</strong> Single record in a table</li>
                        <li><strong>Column:</strong> Field/attribute in a table</li>
                        <li><strong>Query:</strong> Request for data from database</li>
                    </ul>
                    <p><strong>SQL is used by:</strong> MySQL, PostgreSQL, SQLite, Microsoft SQL Server, Oracle, etc.</p>
                `
            },
            'SELECT Statement': {
                content: `
                    <p><strong>SELECT:</strong> Retrieve data from a database</p>
                    <div class="code-block">
-- Select specific columns<br>
SELECT name, email FROM users;<br>
<br>
-- Select all columns<br>
SELECT * FROM users;<br>
<br>
-- Select with WHERE condition<br>
SELECT name, email FROM users WHERE age > 18;<br>
<br>
-- Select with ORDER BY<br>
SELECT name, email FROM users ORDER BY name ASC;
                    </div>
                    <p><strong>Clauses Used with SELECT:</strong></p>
                    <ul>
                        <li><strong>WHERE:</strong> Filter rows based on conditions</li>
                        <li><strong>ORDER BY:</strong> Sort results (ASC/DESC)</li>
                        <li><strong>LIMIT:</strong> Limit number of results</li>
                    </ul>
                `
            },
            'INSERT, UPDATE, DELETE': {
                content: `
                    <p><strong>INSERT:</strong> Add new records to table</p>
                    <div class="code-block">
INSERT INTO users (name, email, age) <br>
VALUES ('John', 'john@email.com', 25);
                    </div>
                    <p><strong>UPDATE:</strong> Modify existing records</p>
                    <div class="code-block">
UPDATE users <br>
SET age = 26 <br>
WHERE name = 'John';
                    </div>
                    <p><strong>DELETE:</strong> Remove records from table</p>
                    <div class="code-block">
DELETE FROM users <br>
WHERE name = 'John';
                    </div>
                    <p><strong>⚠️ Important:</strong> Always use WHERE clause to specify which records to update/delete</p>
                `
            },
            'JOIN Operations': {
                content: `
                    <p><strong>JOINS:</strong> Combine data from multiple tables</p>
                    <div class="code-block">
-- INNER JOIN<br>
SELECT users.name, orders.order_id<br>
FROM users<br>
INNER JOIN orders ON users.id = orders.user_id;
                    </div>
                    <p><strong>Types of JOINS:</strong></p>
                    <ul>
                        <li><strong>INNER JOIN:</strong> Returns matching rows from both tables</li>
                        <li><strong>LEFT JOIN:</strong> All rows from left table + matching from right</li>
                        <li><strong>RIGHT JOIN:</strong> All rows from right table + matching from left</li>
                        <li><strong>FULL OUTER JOIN:</strong> All rows from both tables</li>
                    </ul>
                `
            },
            'Aggregate Functions': {
                content: `
                    <p><strong>Aggregate Functions:</strong> Perform calculations on data</p>
                    <div class="code-block">
-- COUNT: Number of rows<br>
SELECT COUNT(*) FROM users;<br>
<br>
-- SUM: Total of numeric values<br>
SELECT SUM(amount) FROM orders;<br>
<br>
-- AVG: Average value<br>
SELECT AVG(age) FROM users;<br>
<br>
-- MAX/MIN: Maximum/Minimum value<br>
SELECT MAX(salary) FROM employees;
                    </div>
                    <p><strong>GROUP BY:</strong> Group results by column</p>
                    <div class="code-block">
SELECT department, COUNT(*) as emp_count<br>
FROM employees<br>
GROUP BY department;
                    </div>
                `
            }
        }
    }
};

// ========== DOM ELEMENTS ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const themeToggle = document.getElementById('themeToggle');
const notesSection = document.getElementById('notes');
const notesContent = document.getElementById('notesContent');

let currentSubject = null;

// ========== EVENT LISTENERS ==========

// Hamburger Menu Toggle (Mobile)
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (query === '') {
        searchResults.classList.remove('active');
        searchResults.innerHTML = '';
        return;
    }

    const results = [];
    
    // Search through all subjects and topics
    Object.keys(subjectsData).forEach(subjectKey => {
        const subject = subjectsData[subjectKey];
        
        // Check if subject title matches
        if (subject.title.toLowerCase().includes(query)) {
            results.push({
                text: subject.title,
                subject: subjectKey,
                type: 'subject'
            });
        }

        // Check if topics match
        Object.keys(subject.topics).forEach(topicKey => {
            if (topicKey.toLowerCase().includes(query)) {
                results.push({
                    text: `${subject.title} - ${topicKey}`,
                    subject: subjectKey,
                    topic: topicKey,
                    type: 'topic'
                });
            }
        });
    });

    // Display results
    if (results.length > 0) {
        searchResults.innerHTML = results.map((result, index) => `
            <div class="search-result-item" onclick="handleSearchResult('${result.subject}', '${result.topic || ''}')">
                <strong>${result.text}</strong>
            </div>
        `).join('');
        searchResults.classList.add('active');
    } else {
        searchResults.innerHTML = '<div class="search-result-item" style="text-align: center; color: gray;">No results found</div>';
        searchResults.classList.add('active');
    }
});

// Close search results when clicking outside
document.addEventListener('click', (e) => {
    if (e.target !== searchInput) {
        searchResults.classList.remove('active');
    }
});

// Scroll to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// Dark Mode Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save preference
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update button text
    if (isDarkMode) {
        themeToggle.textContent = '☀️ Light Mode';
    } else {
        themeToggle.textContent = '🌙 Dark Mode';
    }
});

// ========== FUNCTIONS ==========

/**
 * Open subject and display its notes
 * @param {string} subject - Subject key (html, css, python, sql)
 */
function openSubject(subject) {
    currentSubject = subject;
    
    // Hide subjects section, show notes section
    document.getElementById('subjects').style.display = 'none';
    notesSection.style.display = 'block';
    
    // Highlight selected subject card
    document.querySelectorAll('.subject-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-subject="${subject}"]`).classList.add('active');
    
    // Load notes content
    loadNotes(subject);
    
    // Scroll to top
    window.scrollTo(0, 0);
}

/**
 * Load notes for a subject
 * @param {string} subject - Subject key
 */
function loadNotes(subject) {
    const data = subjectsData[subject];
    
    let html = `
        <h1>${data.title}</h1>
        <p><strong>Introduction:</strong> ${data.introduction}</p>
        <hr style="margin: 2rem 0; border: none; border-top: 1px solid var(--border-color);">
    `;
    
    // Create sections for each topic
    Object.keys(data.topics).forEach(topicKey => {
        const topic = data.topics[topicKey];
        html += `
            <h2 onclick="toggleTopic(this)" style="cursor: pointer;">
                <span class="toggle-icon">▼</span> ${topicKey}
            </h2>
            <div class="topic-content">
                ${topic.content}
            </div>
        `;
    });
    
    notesContent.innerHTML = html;
    
    // Add event listeners to topic headers
    document.querySelectorAll('.notes-content h2').forEach(h2 => {
        h2.addEventListener('click', function() {
            toggleTopic(this);
        });
    });
}

/**
 * Toggle topic visibility
 * @param {HTMLElement} element - The h2 element clicked
 */
function toggleTopic(element) {
    const content = element.nextElementSibling;
    
    if (content.classList.contains('active')) {
        content.classList.remove('active');
        element.querySelector('.toggle-icon').textContent = '▶';
    } else {
        content.classList.add('active');
        element.querySelector('.toggle-icon').textContent = '▼';
    }
}

/**
 * Close notes and return to subjects
 */
function closeSubject() {
    notesSection.style.display = 'none';
    document.getElementById('subjects').style.display = 'block';
    
    // Remove highlight
    document.querySelectorAll('.subject-card').forEach(card => {
        card.classList.remove('active');
    });
    
    currentSubject = null;
    window.scrollTo(0, 0);
}

/**
 * Handle search result click
 * @param {string} subject - Subject key
 * @param {string} topic - Topic key (optional)
 */
function handleSearchResult(subject, topic) {
    searchInput.value = '';
    searchResults.classList.remove('active');
    
    openSubject(subject);
    
    // If specific topic was searched, open it
    if (topic) {
        setTimeout(() => {
            const h2Elements = document.querySelectorAll('.notes-content h2');
            for (let h2 of h2Elements) {
                if (h2.textContent.includes(topic)) {
                    const content = h2.nextElementSibling;
                    content.classList.add('active');
                    h2.querySelector('.toggle-icon').textContent = '▼';
                    h2.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    break;
                }
            }
        }, 100);
    }
}

/**
 * Scroll to top of page
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========== INITIALIZATION ==========

// Load dark mode preference
window.addEventListener('DOMContentLoaded', () => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    
    if (darkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ Light Mode';
    }
});

// Open first topic by default when notes are loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initial setup if needed
});
