const Services = () => {
  const updateUser = {whatsapp:"0333336369" , email:"ali.khan@example.com"};
  const user = {
    firstName: "Ali",
    lastName: "Khan",
    age: 24,
    city: "Karachi",
    country: "Pakistan",
    ...updateUser
  };
  var x = 5;
  let y = 10;
  const z = 20;
  const users = [
    {
      firstName: "Ali",
      lastName: "Khan",
      age: 24,
      city: "Karachi",
      country: "Pakistan",
    },
    {
      firstName: "Ayesha",
      lastName: "Ahmed",
      age: 22,
      city: "Lahore",
      country: "Pakistan",
    },
    {
      firstName: "Usman",
      lastName: "Malik",
      age: 30,
      city: "Islamabad",
      country: "Pakistan",
    },
    {
      firstName: "Fatima",
      lastName: "Sheikh",
      age: 27,
      city: "Faisalabad",
      country: "Pakistan",
    },
    {
      firstName: "Hassan",
      lastName: "Raza",
      age: 29,
      city: "Multan",
      country: "Pakistan",
    },
    {
      firstName: "Zain",
      lastName: "Iqbal",
      age: 21,
      city: "Peshawar",
      country: "Pakistan",
    },
    {
      firstName: "Sara",
      lastName: "Noor",
      age: 26,
      city: "Quetta",
      country: "Pakistan",
    },
    {
      firstName: "Bilal",
      lastName: "Siddiqui",
      age: 32,
      city: "Hyderabad",
      country: "Pakistan",
    },
    {
      firstName: "Mariam",
      lastName: "Javed",
      age: 25,
      city: "Sialkot",
      country: "Pakistan",
    },
    {
      firstName: "Hamza",
      lastName: "Butt",
      age: 28,
      city: "Rawalpindi",
      country: "Pakistan",
    },
  ];
  const { firstName, lastName, age, city, country, whatsapp, email } = user;
  console.log('user :>> ', user);
  return (
    <div className=" py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h1 className="text-center text-primary ">This is Hero section</h1>
            <h2 className="text-center">
              <var> var x= {x}</var>
            </h2>
            <h2 className="text-center">
              <var> let y= {y}</var>
            </h2>
            <h2 className="text-center">
              <var> const z= {z}</var>
            </h2>
            <hr />
            <hr />
            <h2 className="text-center text-primary ">User</h2>
            <ul>
              <li>First Name: {firstName}</li>
              <li>Last Name: {lastName}</li>
              <li>Age: {age}</li>
              <li>City: {city}</li>
              <li>Country: {country}</li>
             {whatsapp? <li>WhatsApp: {whatsapp}</li>:""}
             {email&& <li>Email: {email}</li> }
            </ul>
            <hr />
            <hr />
            <h2 className="text-center text-primary ">Users</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Age</th>
                  <th>City</th>
                  <th>Country</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => {
                  return (
                    <tr key={index}>
                      <th>{index + 1}</th>
                      <td>{user.firstName}</td>
                      <td>{user.lastName}</td>
                      <td>{user.age}</td>
                      <td>{user.city}</td>
                      <td>{user.country}</td>
                      <td>
                        <button className="btn btn-sm btn-info me-2">
                          Edit
                        </button>
                        <button className="btn btn-sm btn-danger">
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
