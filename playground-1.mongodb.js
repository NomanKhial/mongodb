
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
