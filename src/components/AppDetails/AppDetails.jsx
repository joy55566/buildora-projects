import React from 'react';
import demoApp from '../../assets/demo-app.webp';
import downloadIcon from '../../assets/icon-downloads.png';
import starIcon from '../../assets/icon-ratings.png';
import reviewIcon from '../../assets/icon-review.png';

const AppDetails = () => {
    return (
        <div>
            <div className='flex text-black p-5 max-w-[1300px] my-16 flex-col lg:flex-row gap-7 mx-auto border-b border-[#00193161] shadow-lg'>
                <img src={demoApp} alt="" />
                <div>
                    <div className='border-b border-[#00193161] pb-5 w-full'>
                        <h2 className='text-[#001931] font-bold text-3xl'>SmPlan:ToDo List with Reminder</h2>
                        <p>Developed by <span className="font-bold bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">productive.io</span></p>
                    </div>
                    <div className='flex gap-10 my-5'>
                        <div>
                            <img className='w-[30px]' src={downloadIcon} alt="" />
                            <p className='text-[#001931] text-[14px]'>Download</p>
                            <h1 className='text-4xl font-bold'>8M</h1>
                        </div>
                        <div>
                            <img className='w-[30px]'  src={starIcon} alt="" />
                            <p className='text-[#001931] text-[14px]'>Average Ratings</p>
                            <h1 className='text-4xl font-bold'>4.9</h1>
                        </div>
                        <div>
                            <img className='w-[30px]'  src={reviewIcon} alt="" />
                            <p className='text-[#001931] text-[14px]'>Total Reviews</p>
                            <h1 className='text-4xl font-bold'>54K</h1>
                        </div>
                    </div>
                    <button className='bg-[#00D390] py-2 px-3 rounded-[6px]'>Install Now (291 MB)</button>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;