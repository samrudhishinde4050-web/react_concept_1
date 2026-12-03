import Card from "./components/Card"
import ProjectCard from "./components/ProjectCard"
import StudentCard from "./components/StudentCard"
import Accordian from "./components/Accordian"
import ProgressBar from "./components/ProgressBar"
import EmployeeTable from "./components/EmployeeTable"
import ProductModal from "./components/ProductModal"
import ObjectStudentProps from "./components/ObjectStudentProps"
import EmployeeProp from "./components/EmployeeProp"
import ArrayListProps from "./components/ArrayListProps"
import MyButtonFunctionProps from "./components/MyButtonFunctionProps"
import DispalyStdentNameProps from "./components/DispalyStdentNameProps"
import BooleanButtonDisable from "./components/BooleanButtonDisable"
import PassingNullProps from "./components/PassingNullProps"
function App() {
// const employees =[
//   {
//     id:1,
//     name:"Sonal Kumbhar",
//     designation:"React Developer",
//     salary:50000

//   },
//   {
//     id:2,
//     name:"Samruddhi Shinde",
//     designation:"java Developer",
//     salary:55000

//   },
//   {
//     id:3,
//     name:"Sanika Lad",
//     designation:"CSS Developer",
//     salary:60000

//   },
//   {
//     id:4,
//     name:"Omkar Patil",
//     designation:"Frontend Developer",
//     salary:70000

//   }

// ]

const studentData ={
  name: "Sam",
  rollNo: 201,
  city: "Pune",
  course: "MERN"
}

const studentData1 ={
  name: "Sam",
  rollNo: 201,
  city: "Pune",
  course: "MERN"
}

const studentData2 ={
  name: "Sam",
  rollNo: 201,
  city: "Pune",
  course: "MERN"
}


const employeData={
  name :"Sonal",
  Salary: 30000,
  age: 22,
  city:"Sangali"
}

const employeData1={
  name :"Sonal",
  Salary: 30000,
  age: 22,
  city:"Sangali"
}

const employeData2={
  name :"Sonal",
  Salary: 30000,
  age: 22,
  city:"Sangali"
}

const techList =["HTML","JAVA", "Python","Node JS", "Express JS"];


function showMeassge(){
  alert("This is React js");
}

function showMeassge1(){
  alert("This is Express js");
}


function dispalyStudent(name){
  alert("Student Name" +name);
}

  return (
    <>
      <h1>Welcome to Concepts</h1>
      {/* <div className="container">
        <div className="row">
          <div className="col-md-4">
            <Card title="Todays match Nz vs India" description="This is a simple card. lorem ipsum dolor sit amet." />
          </div>
          <div className="col-md-4">
            <Card title="Todays match Nz vs India" description="This is a simple card. lorem ipsum dolor sit amet." />
          </div>
          <div className="col-md-4">
            <Card title="Todays match Nz vs India" description="This is a simple card. lorem ipsum dolor sit amet." />
          </div>
        </div>
      </div> */}

      <hr>
      </hr>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <StudentCard name="Sonal Kumbhar" course="React" duration="3 months" status="Active" />
          </div>

          <div className="col-md-6">
            <StudentCard name="Neha Marathe" course="marn" duration="2 months" status="deactive" />
          </div>

          <div className="col-md-6">
            <StudentCard name="Sanika Lad" course="html" duration="1 months" status="Active" />
          </div>

          <div className="col-md-6">
            <StudentCard name="Omkar patil" course="css" duration="4 months" status="deactive" />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <ProjectCard image="https://media.istockphoto.com/id/520700958/photo/beautiful-flowers-background.jpg?s=612x612&w=0&k=20&c=A7WF8MScj3YNBTA-qFQEKm-Xphzmi_mfaOqjq27--j4=" productName="Flower" price={10} available={true} />
          </div>

          <div className="col-md-6">
            <ProjectCard image="https://media.istockphoto.com/id/520700958/photo/beautiful-flowers-background.jpg?s=612x612&w=0&k=20&c=A7WF8MScj3YNBTA-qFQEKm-Xphzmi_mfaOqjq27--j4=" productName="Flower" price={10} available={true} />
          </div>

          <hr />

          <hr />

          <div className="container mt-4">
            <div className="row">

              {/* Left Side - Accordion */}
              <div className="col-md-6">

                <h2>Frequently Asked Questions</h2>

                <Accordian
                  id="1"
                  title="How it works?"
                  content="Bootstrap is a powerful, feature-packed frontend toolkit. Build anything—from prototype to production—in minutes."
                />

                <Accordian
                  id="2"
                  title="What is React?"
                  content="React is a JavaScript library used to build interactive and reusable user interfaces."
                />

              </div>

              {/* Right Side - My Skills */}
              <div className="col-md-6">

                <h2>My Skills</h2>

                <ProgressBar
                  subject="HTML"
                  percent={80}
                  color="info"
                />

                <ProgressBar
                  subject="JAVA"
                  percent={60}
                  color="success"
                />

                <ProgressBar
                  subject="CSS"
                  percent={100}
                  color="warning"
                />

              </div>

            </div>
          </div>
        </div>
      </div>
      
      <hr></hr>
      {/* <div className="container">
        <div className="row">
          <h2>Employee Details</h2>
          <div className="com-md-12">
            <EmployeeTable employee ={employees} />
          </div>
        </div>
      </div> */}

      <hr />


<div className="container mt-4">
    <h2 className="text-center mb-4">Product Details</h2>

    <div className="row">

        <div className="col-md-4">
            <ProductModal
                id="one"
                title="Product 1"
                productname="Laptop"
                description="This is a high-performance laptop."
                buttonname="Buy Now"
            />
        </div>

        <div className="col-md-4">
            <ProductModal
                id="two"
                title="Product 2"
                productname="Mobile"
                description="This is a latest smartphone."
                buttonname="Add to Cart"
            />
        </div>

        <div className="col-md-4">
            <ProductModal
                id="three"
                title="Product 3"
                productname="Headphones"
                description="These are wireless headphones."
                buttonname="View Details"
            />
        </div>

    </div>
</div>

<hr />
<div className="container">
  <div className="row">
    <h2>Student Inforamation</h2>
  <div className="col-md-3">
      <ObjectStudentProps student={studentData}/>
  </div>

  <div className="col-md-3">
      <ObjectStudentProps student={studentData1}/>
  </div>

  <div className="col-md-3">
      <ObjectStudentProps student={studentData2}/>
  </div>
  </div>
</div>
<hr /> <hr />

 <div className="container">
  <div className="row">
    <h2>Employee Information</h2>
    <div className="col-md-4">
      <EmployeeProp employe={ employeData}/>
    </div>

     <div className="col-md-4">
      <EmployeeProp employe={ employeData1}/>
    </div>

     <div className="col-md-4">
      <EmployeeProp employe={ employeData2}/>
    </div>
  </div>
 </div>
 <hr />

 <div className="container">
  <div className="row">
    <h1>ArrayList</h1>
    <div className="col-md-6">
      <ArrayListProps technologies ={ techList }/>
    </div>
  </div>
 </div>
  <hr/> <hr />

  <div className="container">
    <div className="row">
      <div className="col-md-2">
     <MyButtonFunctionProps handleClick={showMeassge}/>
      </div>

      <div className="col-md-2">
     <MyButtonFunctionProps handleClick={showMeassge1}/>
      </div>

      <div className="col-md-2">
     <DispalyStdentNameProps name="Prathmesh Patil" showDetails={dispalyStudent}/>
      </div>

      <div className="col-md-2">
     <DispalyStdentNameProps name="Vamini Shinde" showDetails={dispalyStudent}/>
      </div>


      <div className="col-md-2">
    <BooleanButtonDisable isDisabled={false}/>
      </div>

      <div className="col-md-2">
    <BooleanButtonDisable isDisabled={true}/>
      </div>

       <div className="col-md-4 mb-5 mt-5">
   <PassingNullProps name ="Vrunda"/>
      </div>

      <div className="col-md-4 mb-5 mt-5">
   <PassingNullProps name ={null}/>
      </div>
    </div>
  </div>


    </>
  )
}

export default App