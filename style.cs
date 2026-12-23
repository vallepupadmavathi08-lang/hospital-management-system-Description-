
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    display: flex;
    background: #f4f7fc;
    color: #333;
}

.sidebar {
    width: 240px;
    height: 100vh;
    background: #123c69;
    color: white;
    padding: 25px 15px;
    position: fixed;
}

.sidebar h2 {
    margin-bottom: 40px;
}

.menu-title {
    color: #b9cde5;
    margin-bottom: 15px;
    font-size: 12px;
}

.sidebar a {
    display: block;
    color: white;
    text-decoration: none;
    padding: 15px;
    margin: 8px 0;
    border-radius: 7px;
}

.sidebar a:hover {
    background: #2468a5;
}

.main {
    margin-left: 240px;
    width: calc(100% - 240px);
    padding: 25px;
}

header {
    background: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    border-radius: 10px;
    margin-bottom: 25px;
}

.section {
    background: white;
    padding: 25px;
    border-radius: 10px;
    margin-bottom: 20px;
}

.hidden {
    display: none;
}

.cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin: 25px 0;
}

.card {
    background: #e7f1ff;
    padding: 25px;
    border-radius: 10px;
    border-left: 5px solid #2878bd;
}

.card h3 {
    font-size: 15px;
    margin-bottom: 15px;
}

.card h1 {
    color: #123c69;
}

form {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 25px 0;
}

input, select {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    flex: 1;
    min-width: 150px;
}

button {
    background: #1769aa;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 6px;
    cursor: pointer;
}

button:hover {
    background: #0d4778;
}

table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    overflow-wrap: anywhere;
}

th, td {
    padding: 13px;
    border-bottom: 1px solid #ddd;
    text-align: left;
}

th {
    background: #e7f1ff;
}

.delete-btn {
    background: #dc3545;
    padding: 8px 12px;
}

@media(max-width: 900px) {
    .cards {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media(max-width: 600px) {
    .sidebar {
        width: 150px;
        padding: 15px 8px;
    }

    .sidebar h2 {
        font-size: 17px;
    }

    .sidebar a {
        font-size: 13px;
        padding: 10px 5px;
    }

    .main {
        margin-left: 150px;
        width: calc(100% - 150px);
        padding: 12px;
    }

    .cards {
        grid-template-columns: 1fr;
    }

    header {
        flex-direction: column;
        gap: 10px;
    }

    .section {
        padding: 12px;
        overflow-x: auto;
    }
}
