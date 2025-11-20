import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import React, { useState } from 'react';
import BlurCircle from './BlurCircle';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const DateDelect = ({ dateTime, id }) => {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(null);

    const onBooking = () => {
        if (!selected) {
            return toast("Please select a date");
        }
        navigate(`/movies/${id}/${selected}`);
        scrollTo(0, 0);
    };

    if (!dateTime || Object.keys(dateTime).length === 0) {
        return <p className="text-gray-400 mt-4">No showtimes available.</p>;
    }

    return (
<div id='date-select' className="flex flex-col md:flex-row items-start justify-between gap-10 relative p-8 bg-primary/10 border border-primary/20 rounded-lg">
    <BlurCircle top="-100px" left="-100px" />
    <BlurCircle top="100px" right="-100px" />
    
    {/* Dates Section */}
    <div className="flex-1">
        <p className="text-lg font-semibold">Choose Date</p>
        <div className='flex items-center gap-6 text-sm mt-5'>
            <ChevronLeftIcon width={28} />
            <span className='grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-4'>
                {Object.keys(dateTime).map((dateKey, index) => (
                    <button
                        onClick={() => setSelected(dateKey)}
                        key={index}
                        className={`flex flex-col items-center justify-center px-4 py-2 rounded cursor-pointer
                        ${selected === dateKey ? "bg-primary text-white" : "border border-primary/70"}`}
                    >
                        <span>{new Date(dateKey).getDate()}</span>
                        <span>{new Date(dateKey).toLocaleDateString("en-IN", { month: "long" })}</span>
                    </button>
                ))}
            </span>
            <ChevronRightIcon width={28} />
        </div>
    </div>

    {/* Book Now Button */}
    <div className="flex items-center justify-end md:mt-12 mt-4">
        <button
            onClick={onBooking}
            className='bg-primary text-white px-8 py-2 rounded hover:bg-primary/90 transition-all cursor-pointer'
        >
            Book Now
        </button>
    </div>
</div>
    )
};

export default DateDelect;
