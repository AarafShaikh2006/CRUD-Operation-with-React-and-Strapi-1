// 1. Import Area

import { useEffect, useState } from "react";


// 2. Definition Area
function Teacher() {
  // 2.1 Hook Area

  // const [variable,setVariable]= useState(initialValue);
  const [teachers,setTeachers]=useState([
                                          {id:1,
                                          name: 'sunil',
                                          createdAt:'1234123'
                                          },
                                          {id:2,
                                          name: 'Alfaz',
                                          createdAt:'18393233'
                                          }
                                        ])

  // useEffect is for page load
  // I want to call the api after the page load
  // useEffect (cbfn,arr);
  // cbfn= Callback function ()=>{}
  // arr= Array []
  useEffect(()=>{
    // what you write here will be executed after the pageload/component render
  
    fetch(`http://localhost:1337/api/teachers`)
    .then((res)=>{
      // this make response Json readable
      return res.json()
    })
    .then((data)=>{
      console.log(data.data);
      let newaoo=data.data.map((cv,idx,arr)=>{
    return{
        id:cv.id,
        name: cv.attributes.name,
        createdAt:cv.attributes.createdAt
    }

})
      setTeachers(newaoo)
    })
    .catch();
  
  },[]);
  // receivedData(actualArgument1,actualArgument2,.....)

  // Every Hook is a function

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
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="exampleInputEmail1"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label
                  htmlFor="exampleInputPassword1"
                  className="form-label"
                >
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="exampleInputPassword1"
                  placeholder="Enter your password"
                />
              </div>

              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />
                <label
                  className="form-check-label"
                  htmlFor="rememberMe"
                >
                  Remember Me
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Login
              </button>
            </form>
            <br/>
            <hr/>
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
      teachers.map((cv,idx,arr)=>{
        return  <tr>
        <td>{cv.id}</td>
        <td>{cv.name}</td>
        <td>{cv.createdAt}</td>
    </tr>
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