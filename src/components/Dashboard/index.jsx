import Navbar from "./components/Navbar";

function Dashboard() {
  return (
    <>
        <Navbar />
 
          <div className="az-content az-content-dashboard">
            <div className="container">
              <div className="az-content-body">
                <div className="az-dashboard-one-title">
                  <div  style={{textAlign: 'center', width: '100%'}}>
                    <h2 className="az-dashboard-title">Hi, welcome back!</h2>
                    <p className="az-dashboard-text " style={{textAlign: 'center'}}>
                      Moselle admin panel
                    </p>
                  </div>
                </div> 
              </div> 
            </div>
          </div> 


    </>
  )
}

export default Dashboard;