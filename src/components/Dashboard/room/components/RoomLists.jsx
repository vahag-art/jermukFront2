"use client";
import { useEffect, useState } from "react";  

export default function RoomsLists(){
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRooms() {
        try {
            const response = await fetch("/api/room");
            if (!response.ok) {
            throw new Error("Failed to fetch rooms");
            }
            const data = await response.json();
            setRooms(data);
        } catch (error) {
            console.error("Error fetching rooms:", error);
        } finally {
            setLoading(false);
        }
        }

        fetchRooms();
    }, []);

    const handleRemoveRoom = async (roomId) => {
        if (!confirm("Are you sure you want to delete this room?")) return;
    
        try {
            const response = await fetch(`/api/room/?id=${roomId}`, {
                method: "DELETE",
            });
    
            if (!response.ok) {
                throw new Error("Failed to delete room");
            }
    
            // Update UI by filtering out the deleted room
            setRooms((prevRooms) => prevRooms.filter((room) => room._id !== roomId));
    
            alert("Room deleted successfully!");
        } catch (error) {
            console.error("Error deleting room:", error);
            alert("Failed to delete room. Please try again.");
        }
    };


    if (loading) {
        return <p className="mg-b-20">Loading Rooms...</p>;
    }

    if (rooms.length === 0) {
        return <p className="mg-b-20">No Rooms Available</p>;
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
                        {rooms.map((room) => (
                            <tr key={room._id}>
                                <td style={{width: "100%"}}>
                                    <a href={`/dashboard/rooms/${room._id}`}>
                                        {room.name.en}
                                    </a>
                                </td> 
                                <td style={{textAlign: "center"}}>
                                    <button className="btn-remove" onClick={() => handleRemoveRoom(room._id)}>
                                        X
                                    </button>
                                </td>
                            </tr>  
                        ))}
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