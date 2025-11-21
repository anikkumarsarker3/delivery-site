import React from 'react';

const ReviewCard = ({ review }) => {
    const { userName, user_photoURL } = review;
    return (
        <div class="max-w-sm bg-white rounded-xl p-6 shadow-sm border border-gray-100">

            <div class="text-teal-300 text-4xl mb-3 leading-none">“</div>


            <p class="text-gray-600 text-sm leading-relaxed">
                {review.review}
            </p>

            <div class="border-t border-dashed border-gray-600 my-5"></div>

            <div class="flex items-center gap-3">
                {/* <div class="w-10 h-10 bg-teal-900 rounded-full"></div> */}
                <img src={user_photoURL} alt="" className='w-10 h-10 bg-teal-900 rounded-full' />

                <div>
                    <h3 class="font-semibold text-gray-800">{userName}</h3>
                    <p class="text-gray-500 text-sm">Senior Product Designer</p>
                </div>
            </div>
        </div>
    );
};

export default ReviewCard;