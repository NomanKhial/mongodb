
use('school');


db.students.insertOne({
  name: 'John Doe',
  age: 21,
  gender: "Male",
  grade: "A",
  Marks: 94
})

db.students.insertMany(
  [
  {"name": "Alice", "age": 20, "gender": "female", "marks": 85, "grade": "B"},
  {"name": "Bob", "age": 22, "gender": "male", "marks": 91, "grade": "A"},
  {"name": "Charlie", "age": 21, "gender": "male", "marks": 78, "grade": "C"},
  {"name": "Diana", "age": 19, "gender": "female", "marks": 88, "grade": "B"},
  {"name": "Eve", "age": 23, "gender": "female", "marks": 92, "grade": "A"},
  {"name": "Frank", "age": 20, "gender": "male", "marks": 74, "grade": "C"},
  {"name": "Grace", "age": 22, "gender": "female", "marks": 80, "grade": "B"},
  {"name": "Henry", "age": 21, "gender": "male", "marks": 67, "grade": "C"},
  {"name": "Ivy", "age": 19, "gender": "female", "marks": 93, "grade": "A"},
  {"name": "Jack", "age": 22, "gender": "male", "marks": 78, "grade": "B"},
  {"name": "Katherine", "age": 21, "gender": "female", "marks": 84, "grade": "B"},
  {"name": "Leo", "age": 20, "gender": "male", "marks": 69, "grade": "C"},
  {"name": "Mia", "age": 23, "gender": "female", "marks": 90, "grade": "A"},
  {"name": "Nathan", "age": 22, "gender": "male", "marks": 76, "grade": "B"},
  {"name": "Olivia", "age": 21, "gender": "female", "marks": 85, "grade": "A"},
  {"name": "Peter", "age": 20, "gender": "male", "marks": 92, "grade": "A"},
  {"name": "Quinn", "age": 22, "gender": "female", "marks": 77, "grade": "B"},
  {"name": "Rachel", "age": 21, "gender": "female", "marks": 81, "grade": "B"},
  {"name": "Sam", "age": 23, "gender": "male", "marks": 70, "grade": "C"},
  {"name": "Tom", "age": 22, "gender": "male", "marks": 66, "grade": "C"}
]

)


db.students.insertMany(
   
)

students.forEach(function(student) {
    // Conditionally set courses based on gender
    if (student.gender === "female") {
        student.courses = ["Arabic", "English", "Latin"];
    } else if (student.gender === "male") {
        student.courses = ["Urdu", "Hindi", "French"];
    }

    // Add an insert operation for the bulk operation array
    bulkOps.push({
        insertOne: {
            document: student
        }
    });
});


db.students.deleteMany({

})

db.students.createIndex({name: 1}, {unique: true})

db.students.find({})



// Prepare the bulk operations array
var bulkOps = [];

// Loop through the students in the collection
db.students.find().forEach(function(student) {
    var courses = [];

    // Conditionally set the courses based on gender
    if (student.gender === "female") {
        courses = ["Arabic", "English", "Latin"];
    } else if (student.gender === "male") {
        courses = ["Urdu", "Hindi", "French"];
    }

    // Add the update operation to the bulkOps array
    bulkOps.push({
        updateOne: {
            filter: { _id: student._id },  // Find the student by their _id
            update: { $set: { courses: courses } },  // Set the courses array
            upsert: false  // Don't insert if the document does not exist
        }
    });
});

// Perform the bulk write operation to update all students
db.students.bulkWrite(bulkOps);

db.students.find({})

db.students.updateMany({}, {$pop: {courses: 1}})
db.students.updateMany({}, {$addToSet: {courses: {$each: ["Noman", "salman"]}}})
db.students.updateMany({}, {$pop: {courses: -1}})
db.students.updateMany({}, {$pull: {courses: {$in: ["Noman", "salman"]}}})
db.students.updateMany({}, {$unset: {courses: ""}})
db.students.find({})

  db.students.insertMany([
    {
        name: "Alice",
        age: 20,
        gender: "female",
        marks: 88,
        grade: "A",
        courses: [
            { courseName: "Mathematics", instructor: "Dr. Smith", duration: "3 months" },
            { courseName: "Physics", instructor: "Dr. Brown", duration: "4 months" }
        ]
    },
    {
        name: "Bob",
        age: 22,
        gender: "male",
        marks: 75,
        grade: "B",
        courses: [
            { courseName: "Literature", instructor: "Prof. Johnson", duration: "2 months" },
            { courseName: "History", instructor: "Prof. Lee", duration: "2.5 months" }
        ]
    },
    {
        name: "Carol",
        age: 23,
        gender: "female",
        marks: 92,
        grade: "A",
        courses: [
            { courseName: "Biology", instructor: "Dr. Adams", duration: "3 months" },
            { courseName: "Chemistry", instructor: "Dr. Harris", duration: "4 months" },
            { courseName: "English", instructor: "Prof. Walker", duration: "3 months" }
        ]
    },
    {
        name: "David",
        age: 21,
        gender: "male",
        marks: 79,
        grade: "B",
        courses: [
            { courseName: "Art", instructor: "Dr. Taylor", duration: "1.5 months" },
            { courseName: "Music", instructor: "Prof. King", duration: "2 months" }
        ]
    },
    {
        name: "Eva",
        age: 20,
        gender: "female",
        marks: 85,
        grade: "A",
        courses: [
            { courseName: "Philosophy", instructor: "Dr. Moore", duration: "2 months" },
            { courseName: "Psychology", instructor: "Prof. Scott", duration: "3 months" }
        ]
    },
    {
        name: "Frank",
        age: 24,
        gender: "male",
        marks: 77,
        grade: "C",
        courses: [
            { courseName: "Engineering", instructor: "Dr. Carter", duration: "4 months" },
            { courseName: "Economics", instructor: "Prof. Harris", duration: "3 months" }
        ]
    },
    {
        name: "Grace",
        age: 25,
        gender: "female",
        marks: 90,
        grade: "A",
        courses: [
            { courseName: "Marketing", instructor: "Prof. Murphy", duration: "3 months" },
            { courseName: "Finance", instructor: "Prof. Green", duration: "2.5 months" }
        ]
    },
    {
        name: "Henry",
        age: 26,
        gender: "male",
        marks: 83,
        grade: "B",
        courses: [
            { courseName: "Law", instructor: "Dr. Jackson", duration: "6 months" },
            { courseName: "Philosophy", instructor: "Prof. Collins", duration: "2 months" }
        ]
    },
    {
        name: "Isabella",
        age: 21,
        gender: "female",
        marks: 91,
        grade: "A",
        courses: [
            { courseName: "Computer Science", instructor: "Dr. Evans", duration: "4 months" },
            { courseName: "Artificial Intelligence", instructor: "Prof. Turner", duration: "5 months" }
        ]
    },
    {
        name: "Jack",
        age: 23,
        gender: "male",
        marks: 78,
        grade: "B",
        courses: [
            { courseName: "Business Management", instructor: "Dr. Moore", duration: "4 months" },
            { courseName: "Human Resources", instructor: "Prof. Wright", duration: "2 months" }
        ]
    }
])

//filter opertor
db.students.updateMany({}, {$set: {"courses.$[].instructor": "Noman Khial"}})

//positional opertor
db.students.updateMany({}, {$set:{"cources.$.insructor": "Salman Khial"}})

// indexed match
db.students.updateMany({}, {$set:{"cources.0.insructor": "Salman Khial"}})