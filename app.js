const express = require('express');
const mysql = require('mysql2');
const app = express();

// MySQL connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'RP738964$',
    database: 'c237_studentlistapp'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// View engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

// View all students
app.get('/', (req, res) => {

    const sql = 'SELECT * FROM student';

    connection.query(sql, (error, results) => {

        if (error) {
            console.error(error);
            return res.send('Error Retrieving students');
        }

        res.render('index', { students: results });
    });
});

// View one student
app.get('/student/:id', (req, res) => {

    const studentId = req.params.id;

    const sql = 'SELECT * FROM student WHERE studentId = ?';

    connection.query(sql, [studentId], (error, results) => {

        if (error) {
            console.error(error);
            return res.send('Error Retrieving student');
        }

        if (results.length > 0) {
            res.render('student', { student: results[0] });
        } else {
            res.send('Student not found');
        }
    });
});

// Show add student page
app.get('/addStudent', (req, res) => {
    res.render('addStudent');
});

// Add student
app.post('/addStudent', (req, res) => {

    const { name, dob, contact, image } = req.body;

    const sql =
        'INSERT INTO student (name, dob, contact, image) VALUES (?, ?, ?, ?)';

    connection.query(
        sql,
        [name, dob, contact, image],
        (error, results) => {

            if (error) {
                console.error(error);
                return res.send('Error adding student');
            }

            res.redirect('/');
        }
    );
});
// Edit Student Form
app.get('/editStudent/:id', (req, res) => {

    const studentId = req.params.id;

    const sql =
        'SELECT * FROM student WHERE studentId = ?';

    connection.query(sql, [studentId], (error, results) => {

        if (error) {
            console.error(error);
            return res.send('Error retrieving student');
        }

        if (results.length > 0) {

            res.render('editStudent', {
                student: results[0]
            });

        } else {

            res.send('Student not found');

        }

    });

});

// Update Student
app.post('/editStudent/:id', (req, res) => {

    const studentId = req.params.id;

    const {
        name,
        dob,
        contact,
        image
    } = req.body;

    const sql =
        'UPDATE student SET name = ?, dob = ?, contact = ?, image = ? WHERE studentId = ?';

    connection.query(
        sql,
        [name, dob, contact, image, studentId],
        (error, results) => {

            if (error) {
                console.error(error);
                return res.send('Error updating student');
            }

            res.redirect('/');

        }
    );

});

// Delete Student
app.get('/deleteStudent/:id', (req, res) => {

    const studentId = req.params.id;

    const sql =
        'DELETE FROM student WHERE studentId = ?';

    connection.query(
        sql,
        [studentId],
        (error, results) => {

            if (error) {
                console.error(error);
                return res.send('Error deleting student');
            }

            res.redirect('/');

        }
    );

});
// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});