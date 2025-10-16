"use client"
 
import type React from "react"
 
const MainFooter = () =>{
    return(
        <div className="bg-sidebar overflow-hidden w-auto mt-3 bg-blue-100 border-t border-sidebar-border p-3 flex ">
        
            <div className="max-w-[100px] h-auto">
            <img src="https://camunda.com/wp-content/uploads/2022/09/TCS_NewLogo_Final_RGB.png" alt="tcs logo" />
 
            </div>
            <div className="flex item-center justify-center flex-1">
                <h3 className="text-black">©2025 tata consultancy services.</h3>
            </div>
        </div>
    )
}
 
export default MainFooter;