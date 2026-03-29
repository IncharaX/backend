use("CrudDb")

db.createCollection("Courses")

db.Courses.insertOne({
    name :"Inchara N K",
    domain:"Web dev",
    age:"20",
    projects:"5"  
}
)
db.Courses.insertMany([
    
  {
    "name": "Aarav Sharma",
    "domain": "Web Dev",
    "age": "21",
    "projects": "4"
  },
  {
    "name": "Ananya Reddy",
    "domain": "Data Science",
    "age": "22",
    "projects": "6"
  },
  {
    "name": "Rohit Kumar",
    "domain": "App Dev",
    "age": "20",
    "projects": "3"
  },
  {
    "name": "Sneha Patel",
    "domain": "UI/UX",
    "age": "23",
    "projects": "7"
  },
  {
    "name": "Karan Mehta",
    "domain": "Cyber Security",
    "age": "21",
    "projects": "5"
  },
  {
    "name": "Meera Iyer",
    "domain": "AI/ML",
    "age": "22",
    "projects": "8"
  },
  {
    "name": "Vikram Singh",
    "domain": "Backend Dev",
    "age": "24",
    "projects": "6"
  },
  {
    "name": "Pooja Nair",
    "domain": "Frontend Dev",
    "age": "20",
    "projects": "4"
  },
  {
    "name": "Aditya Verma",
    "domain": "Cloud Computing",
    "age": "23",
    "projects": "5"
  },
  {
    "name": "Neha Gupta",
    "domain": "Full Stack Dev",
    "age": "21",
    "projects": "7"
  }
]

)
let a = db.Courses.find({age:"20"})
console.log(a.toArray())

let b = db.Courses.findOne({age:"20"})
console.log(b)


// db.Courses.updateOne(
//   { age: "20" },
//   { $set: { age: "21" } }
// )
// db.Courses.updateMany(
//   { age: "20" },
//   { $set: { age: "21" } }
// )

// db.Courses.deleteOne({age:"22"})
// db.Courses.deleteMany({age:"22"})