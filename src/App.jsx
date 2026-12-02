
import Accordian from "./components/Accordian";
import Card from "./components/card";
import EmployeeTable from "./components/EmployeeTable";
import ProductModal from "./components/ProductModal";
import ProgressBar from "./components/ProgressBar";
import ProjectCard from "./components/ProjectCard";
import StudentCard from "./components/StudentCard";

function App() {
  const employees = [
    {
      id: 1,
      name: "Samrudhi",
      designation: "Manager",
      salary: 40000,
    },
    {
      id: 2,
      name: "Vamini",
      designation: "HR",
      salary: 42000,
    },
    {
      id: 3,
      name: "Vrunda",
      designation: "Developer",
      salary: 49000,
    },
    {
      id: 4,
      name: "Rajani",
      designation: "Admin",
      salary: 44000,
    },
  ];

  return (
    <>
      <h1 className="text-center my-4">Welcome to FCT</h1>

      {/* Match Cards */}
      <div className="container mb-5">
        <div className="row g-3">
          <div className="col-md-4">
            <Card
              title="Today's Match NZ vs India"
              description="Below is an example of a basic card with mixed content."
            />
          </div>

          <div className="col-md-4">
            <Card
              title="Today's Match NZ vs India"
              description="Below is an example of a basic card with mixed content."
            />
          </div>

          <div className="col-md-4">
            <Card
              title="Today's Match NZ vs India"
              description="Below is an example of a basic card with mixed content."
            />
          </div>
        </div>
      </div>

      <hr />

      {/* Student Cards */}
      <div className="container mb-5">
        <div className="row g-3">
          <div className="col-md-6">
            <StudentCard
              name="Sam Shinde"
              course="MERN Stack"
              duration="2hr"
              status="Active"
            />
          </div>

          <div className="col-md-6">
            <StudentCard
              name="Vamini Shinde"
              course="Java Stack"
              duration="2hr"
              status="Active"
            />
          </div>

          <div className="col-md-6">
            <StudentCard
              name="Vrunda Shinde"
              course="Python Stack"
              duration="2hr"
              status="Active"
            />
          </div>

          <div className="col-md-6">
            <StudentCard
              name="Rajani Shinde"
              course="AI Stack"
              duration="2hr"
              status="No"
            />
          </div>
        </div>
      </div>

      <hr />

      {/* Product Cards */}
      <div className="container mb-5">
        <div className="row g-3">
          <div className="col-md-4">
            <ProjectCard
              image="https://assets.unileversolutions.com/v1/123498785.png"
              productName="Facewash"
              price="300 Rs."
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProjectCard
              image="https://assets.unileversolutions.com/v1/123498785.png"
              productName="Facewash"
              price="300 Rs."
              available="Yes"
            />
          </div>

          <div className="col-md-4">
            <ProjectCard
              image="https://assets.unileversolutions.com/v1/123498785.png"
              productName="Facewash"
              price="300 Rs."
              available="Yes"
            />
          </div>
        </div>
      </div>

      <hr />

      {/* FAQ and My Skills */}
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-6">
            <h1>FAQ's</h1>

            <Accordian
              id="one"
              title="How are You?"
              content="The animation effect of this component is dependent on the prefers-reduced-motion media query."
            />

             <Accordian
              id="one"
              title="How are You?"
              content="The animation effect of this component is dependent on the prefers-reduced-motion media query."
            />
          </div>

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

      <hr />
      <hr />

      {/* Employee Details */}
      <div className="container mt-5 mb-5">
        <div className="row">
          <h2>Employee Details</h2>

          <div className="col-md-12">
            <EmployeeTable employees={employees} />
          </div>
        </div>
      </div>

      <hr />

      {/* Product Modal Buttons */}
      <div className="container mt-4 mb-5">
        <div className="row">
          <div className="col-md-12">

            <div className="d-flex flex-row gap-2 flex-wrap">

              <ProductModal
                id="one"
                buttonName="btn1"
                title="Sunscreen"
                description="This sunscreen helps protect your skin from harmful UVA and UVB rays when used as directed. It is an important part of your daily skincare routine, especially when spending time outdoors."
              />

              <ProductModal
                id="Two"
                buttonName="btn2"
                title="Facewash"
                description="This facewash gently removes dirt, excess oil, and impurities from the skin. It helps keep your face clean, fresh, and smooth. Suitable for daily skincare."
              />

              <ProductModal
                id="Three"
                buttonName="btn3"
                title="Moisturizer"
                description="This moisturizer helps hydrate the skin and maintain its natural moisture balance. It keeps the skin soft, smooth, and comfortable throughout the day."
              />

              <ProductModal
                id="Four"
                buttonName="btn4"
                title="Face Serum"
                description="This lightweight face serum supports a healthy-looking complexion. It helps improve the appearance of skin texture and can be applied before moisturizer."
              />

            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default App;
