<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=28&duration=4000&pause=1000&color=00BFFF&center=true&vCenter=true&width=900&lines=Book+Store+API+Tests;Playwright+API+Automation+Project;End-to-End+API+Testing+Workflow" />

---

# 📚 Book Store API Tests

![CI](https://github.com/ThamiresMarina/book-store-api-tests/actions/workflows/playwright.yml/badge.svg)

Automation project created to practice **API testing with Playwright**.

The project validates the main workflows of the **Book Store API** available at:

https://bookstore.toolsqa.com/swagger/

It demonstrates a complete **API automation flow** including authentication, data retrieval, reservation management, update and deletion.

---

# 🚀 Project Goals

This project was created to:

- Practice **API automation with Playwright**
- Understand **authentication workflows**
- Validate **CRUD operations**
- Implement **CI automation with GitHub Actions**
- Structure a **maintainable test architecture**

---

# 🧪 Tested API Flow

The automated tests cover the following scenario:

1️⃣ Create user  
2️⃣ Generate authentication token  
3️⃣ List available books  
4️⃣ Reserve a book  
5️⃣ Update the reserved book  
6️⃣ Delete the book from the user collection  

This validates the complete lifecycle of the API interaction.

---

# 🛠️ Tech Stack

| Tool | Purpose |
|-----|-----|
Playwright | API automation |
JavaScript | Test implementation |
Node.js | Runtime environment |
GitHub Actions | Continuous Integration |
Swagger | API documentation |

---

# 📂 Project Structure

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=28&duration=4000&pause=1000&color=00BFFF&center=true&vCenter=true&width=900&lines=Book+Store+API+Tests;Playwright+API+Automation+Project;End-to-End+API+Testing+Workflow" />

---

# 📚 Book Store API Tests

![CI](https://github.com/ThamiresMarina/book-store-api-tests/actions/workflows/playwright.yml/badge.svg)

Automation project created to practice **API testing with Playwright**.

The project validates the main workflows of the **Book Store API** available at:

https://bookstore.toolsqa.com/swagger/

It demonstrates a complete **API automation flow** including authentication, data retrieval, reservation management, update and deletion.

---

# 🚀 Project Goals

This project was created to:

- Practice **API automation with Playwright**
- Understand **authentication workflows**
- Validate **CRUD operations**
- Implement **CI automation with GitHub Actions**
- Structure a **maintainable test architecture**

---

# 🧪 Tested API Flow

The automated tests cover the following scenario:

1️⃣ Create user  
2️⃣ Generate authentication token  
3️⃣ List available books  
4️⃣ Reserve a book  
5️⃣ Update the reserved book  
6️⃣ Delete the book from the user collection  

This validates the complete lifecycle of the API interaction.

---

# 🛠️ Tech Stack

| Tool | Purpose |
|-----|-----|
Playwright | API automation |
JavaScript | Test implementation |
Node.js | Runtime environment |
GitHub Actions | Continuous Integration |
Swagger | API documentation |

---

# 📂 Project Structure

book-store-api-tests
│
├── fixtures
│ └── user.json
│
├── services
│ ├── authServices.js
│ └── bookServices.js
│
├── tests
│ ├── auth.spec.js
│ └── book.spec.js
│
├── utils
│ └── tokenManager.js
│
├── playwright.config.js
├── package.json
└── README.md


### Folder description

**services**

Contains API request logic.

Example:

- Create user
- Generate token
- Reserve books
- Update reservation
- Delete reservation

---

**tests**

Contains the automated test scenarios.

Example:

- authentication tests
- book reservation workflow

---

**fixtures**

Static test data used in the tests.

Example:


### Folder description

**services**

Contains API request logic.

Example:

- Create user
- Generate token
- Reserve books
- Update reservation
- Delete reservation

---

**tests**

Contains the automated test scenarios.

Example:

- authentication tests
- book reservation workflow

---

**fixtures**

Static test data used in the tests.

Example:

user.json


---

**utils**

Utility helpers such as token management.

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/ThamiresMarina/book-store-api-tests.git

Navigate to the project folder:

cd book-store-api-tests

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install


▶️ Running Tests

npx playwright test


Run a specific test file:

npx playwright test tests/book.spec.js


📊 Test Report

After running the tests you can open the Playwright HTML report:

npx playwright show-report


🔄 Continuous Integration

This project includes GitHub Actions CI.

The pipeline automatically:

installs dependencies

installs Playwright browsers

runs all tests

stores the Playwright report as an artifact

Workflow file:


.github/workflows/playwright.yml


📸 Example Test Output

Example console output when running tests:


Book found: You Don't Know JS

Book reserved successfully

Reservation updated to:
Understanding ECMAScript 6

Book removed from collection


📚 API Reference

Swagger documentation:

https://bookstore.toolsqa.com/swagger/

👩‍💻 Author

Thamires Marina

QA Engineer | API Testing | Test Automation

GitHub
https://github.com/ThamiresMarina

⭐ If you like this project

Feel free to give the repository a star ⭐