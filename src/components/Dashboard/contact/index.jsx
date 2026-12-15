import Navbar from "../components/Navbar"; 
import Heading from "../components/heading";
import ContactsForm from "./components/contactsForm";

function DashboardContact() {
  return (
    <>
        <Navbar /> 


        <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
          <div className="container">
            <div className="az-content-body pd-lg-l-40 d-flex flex-column">

              <Heading title="Contacts " />
               
               <ContactsForm />

            </div>
          </div>
        </div>

    </>
  )
}

export default DashboardContact;