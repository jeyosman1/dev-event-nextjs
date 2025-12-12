"use client"
import Image from "next/image"

const ExploreBtn = () => {
    return (
        <button type="button" id="explore-btn" className="mx-auto mt-7 px-4 py-2 rounded-lg " onClick={() => console.log('Clicked')}
        >
            <a href="#events" >
                Explore Events
                <Image src="/icons/arrow-down.svg" alt="Arrow Down" width={20}  height={20} />
            </a>
        </button>
    )
}
export default ExploreBtn;