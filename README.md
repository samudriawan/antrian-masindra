# Employee Management App

Welcome to the Employee Management App! This is a simple, easy-to-use web application for managing employee data. All the information you enter into the app is automatically and safely saved into an Excel file.

## 📋 Key Features
- **Add Employee**: Enter new employee details (Nomor/Number, Nama/Name, Umur/Age, Alamat/Address). The "Nomor" field is optional.
- **Edit Employee**: Update existing employee information.
- **Delete Employee**: Remove an employee from the list.
- **Auto-Save**: Everything is saved directly to an Excel spreadsheet.

## 🚀 How to Run the Application

If you are opening this for the first time, follow these simple steps:

### Step 1: Prerequisites (First-time only)
1. Make sure you have **Node.js** installed on your computer. If you don't have it, download and install it from the [official Node.js website](https://nodejs.org/) (Choose the "LTS" version).
2. Open this project folder (`Antrian`) on your computer.

### Step 2: Install Required Files (First-time only)
1. Open your **Terminal** or **Command Prompt** inside this folder. (A quick way on Windows is to click the folder's address bar at the top, type `cmd`, and press Enter).
2. Type the following command and press Enter:
   ```bash
   npm install
   ```
3. Wait a few minutes for the installation to finish.

### Step 3: Start the App
1. In the same Terminal or Command Prompt, type the following command and press Enter:
   ```bash
   npm run dev
   ```
2. **Leave this black window open** as long as you are using the app.
3. Open your web browser (like Google Chrome, Edge, or Safari).
4. Type this exact address into the top bar and press Enter:
   **`http://localhost:3000`**

You are now ready to use the app! 🎉

## 📁 Where is my data saved?

Your data is automatically saved in an Excel file located in your project folder here:
`database/namelist.xlsx`

**⚠️ IMPORTANT WARNING:** 
You can open this Excel file to view your data manually, but **please make sure to close the Excel file** before using the web application to add, edit, or delete employees. If the Excel file is left open in Microsoft Excel, the app might not be able to save your new changes.

## 🛑 How to Stop the App
When you are completely done using the app:
1. Go back to the Terminal or Command Prompt window.
2. Press `Ctrl + C` on your keyboard.
3. If it asks "Terminate batch job (Y/N)?", type `Y` and press Enter.
4. You can now close the window.
