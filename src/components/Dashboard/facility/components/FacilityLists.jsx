"use client";
import { useEffect, useState } from "react";  

export default function FacilityLists(){
    const [facilitys, setfacilitys] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchfacilitys() {
        try {
            const response = await fetch("/api/facility");
            if (!response.ok) {
            throw new Error("Failed to fetch Facilities");
            }
            const data = await response.json();
            setfacilitys(data);
        } catch (error) {
            console.error("Error fetching Facilities:", error);
        } finally {
            setLoading(false);
        }
        }

        fetchfacilitys();
    }, []);

    const handleRemoveFacility = async (facilityId) => {
        if (!confirm("Are you sure you want to delete this facility?")) return;
    
        try {
            const response = await fetch(`/api/facility/?id=${facilityId}`, {
                method: "DELETE",
            });
    
            if (!response.ok) {
                throw new Error("Failed to delete facility");
            }
    
            // Update UI by filtering out the deleted facility
            setfacilitys((prevFacilities) => prevFacilities.filter((facility) => facility._id !== facilityId));
    
            alert("facility deleted successfully!");
        } catch (error) {
            console.error("Error deleting facility:", error);
            alert("Failed to delete facility. Please try again.");
        }
    };


    if (loading) {
        return <p className="mg-b-20">Loading Facilities...</p>;
    }

    if (facilitys.length === 0) {
        return <p className="mg-b-20">No Facilities Available</p>;
    }



    return( 

            <>
            <div className="table-responsive">
                <table className="table mg-b-0">
                <thead>
                    <tr> 
                        <th>Name</th> 
                        <th>Remove</th>
                    </tr>
                </thead>
                <tbody>   
                    {
                        facilitys.map((facility, index) => (

                            <tr key={index}>
                                <td style={{width: "100%"}}>
                                    <a href={"/dashboard/facilities/" + facility._id}>
                                        {facility.name.en}
                                    </a>
                                </td> 
                                <td style={{textAlign: "center"}}>
                                    <button className="btn-remove" onClick={() => handleRemoveFacility(facility._id)}>
                                        X
                                    </button>
                                </td>
                            </tr>  
                        ))
                    }
                </tbody>
                </table>
            </div>
            {/* table-responsive */}

            <style jsx>{`
                .section {
                margin-bottom: 20px;
                }
                label {
                font-weight: bold;
                margin-bottom: 5px;
                display: block;
                }
                .input-group {
                display: flex;
                align-items: center;
                gap: 10px;
                }
                .btn-remove {
                color: red;
                cursor: pointer;
                }
                .btn-add {
                margin-top: 10px;
                color: blue;
                cursor: pointer;
                }
                .btn-submit {
                margin-top: 20px;
                padding: 10px 15px;
                background: blue;
                color: white;
                border: none;
                cursor: pointer;
                }
            `}</style>
            </> 
    )
}