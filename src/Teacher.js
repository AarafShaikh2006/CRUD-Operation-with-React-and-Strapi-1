// 1. Import Area
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

// 2. Definition Area
function Teacher() {
  // 2.1 Hook Area

  // const [variable,setVariable]= useState(initialValue);
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState("");

  // ✅ Extracted fetch logic into a reusable function
  const fetchTeachers = () => {
    fetch(`http://localhost:1337/api/teachers`)
      .then((res) => {
        // this make response Json readable
        return res.json();
      })
      .then((data) => {
        console.log(data.data);
        let newaoo = data.data.map((cv, idx, arr) => {
          return { 
            id: cv.id,
            name: cv.attributes.name,
            createdAt: cv.attributes.createdAt,
          };
        });
        setTeachers(newaoo);
      })
      .catch((err) => console.log("GET error:", err)); // ✅ Fixed: empty catch
  };

  // useEffect is for page load
  // I want to call the api after the page load

  // useEffect (cbfn,arr);
  // cbfn= Callback function ()=>{}
  // arr= Array []

  useEffect(() => {
    // what you write here will be executed after the pageload/component render

    fetchTeachers(); // ✅ Fixed: calls reusable fetchTeachers

  }, []);
  // receivedData(actualArgument1,actualArgument2,.....)

  // Every Hook is a function

  let sendData = () => {
    const payload = {
      data: {
        name: name, // ✅ Fixed: uses live state from input
      },
    };

    fetch(`http://localhost:1337/api/teachers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload), // ✅ Fixed: "body" should not be in quotes
    })
      .then((res) => {
        // I want to covert the response into json readable
        return res.json();
      })
      .then((data) => {
        console.log(data);

        if(data){
          Swal.fire({
          title: "Teacher Created Successfully!",
          icon: "success",
          draggable: true
        });
        }
        setName("");        // ✅ Clears the input after submit
        fetchTeachers();    // ✅ Refreshes the table after POST
      })
      .catch((err) => {
        console.log(err);
      });
  };

  //2.2 function definition area

  //2.3 Return statement
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg rounded-4 p-4">
            <h2 className="text-center mb-4">Teacher Login</h2>

            <form>
              <div className="mb-3">
                <label
                  htmlFor="exampleInputEmail1"
                  className="form-label"
                >
                  Teacher name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleInputEmail1"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)} // ✅ Fixed: updates state on type
                />
              </div>
              <button
                type="button"                              // ✅ Fixed: prevents page reload
                className="btn btn-primary w-100"
                onClick={() => { sendData(); }}
              >
                Login
              </button>
            </form>
            <br />
            <hr />
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Name</th>
                  <th scope="col">CreatedAt</th>
                </tr>
              </thead>
              <tbody>
                {
                  teachers.map((cv, idx, arr) => {
                    return <tr key={cv.id}>  {/* ✅ Fixed: added key prop */}
                      <td>{cv.id}</td>
                      <td>{cv.name}</td>
                      <td>{cv.createdAt}</td>
                    </tr>;
                  })
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
// 3.Export Area
export default Teacher;