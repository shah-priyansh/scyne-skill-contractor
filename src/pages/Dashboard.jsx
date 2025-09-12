import React from "react";
import SearchInput from "@/components/SearchInput.jsx";


export default function Dashboard() {
    return (
        <div>
            <div className={'p-3 sm:p-3 md:p-5 page-top-head border-b border-light min-h-[74px]'}>
                <div className={'flex flex-col gap-3'}>
                    <div className={'text-base sm:text-base md:text-xl font-bold'}>Dashboard</div>
                </div>
            </div>
            <div className={'p-3 sm:p-3 md:p-5 bg-gray-50'}>
                <div className={'grid grid-cols-4 gap-3 mb-4'}>
                    <div className={'col-span-4 sm:col-span-2 md:col-span-2 xl:col-span-1'}>
                        <div className={'bg-white border-1 border-light p-4 rounded-xl'}>
                            <div className={'text-[var(--light-700)] uppercase font-medium text-base mb-4'}>Active Projects
                            </div>
                            <div>
                                <div className={'text-base sm:text-base md:text-xl font-bold'}>04 Projects</div>
                            </div>
                        </div>
                    </div>
                    <div className={'col-span-4 sm:col-span-2 md:col-span-2 xl:col-span-1'}>
                        <div className={'bg-white border-1 border-light p-4 rounded-xl'}>
                            <div className={'text-[var(--light-700)] uppercase font-medium text-base mb-4'}>
                                Total Hours
                            </div>
                            <div>
                                <div className={'text-base sm:text-base md:text-xl font-bold'}>46.25 / 40 hrs</div>
                            </div>
                        </div>
                    </div>
                    <div className={'col-span-4 sm:col-span-2 md:col-span-2 xl:col-span-1'}>
                        <div className={'bg-white border-1 border-light p-4 rounded-xl'}>
                            <div className={'text-[var(--light-700)] uppercase font-medium text-base mb-4'}>Total Timesheets
                            </div>
                            <div>
                                <div className={'text-base sm:text-base md:text-xl font-bold'}>3 Timesheets
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className={'col-span-4 sm:col-span-2 md:col-span-2 xl:col-span-1'}>
                        <div className={'bg-white border-1 border-light p-4 rounded-xl'}>
                            <div className={'text-[var(--light-700)] uppercase font-medium text-base mb-4'}>Invoiced Amount
                            </div>
                            <div>
                                <div className={'text-base sm:text-base md:text-xl font-bold'}>$1650.50</div>

                            </div>
                        </div>
                    </div>
                </div>
                <div className={'grid grid-cols-12 gap-3 mb-4'}>
                    <div className={'col-span-12 sm:col-span-12 md:col-span-12 xl:col-span-8'}>
                        <div className={'card bg-white flex flex-col border-1 border-light rounded-[16px]'}>
                            <div
                                className={'card-header p-4 sm:p-4 md:px-5 md:py-4 flex justify-between'}>
                                <div className={'font-semibold text-xs sm:text-sm md:text-base flex gap-3 items-center'}>
                                    Hours Distribution
                                </div>
                            </div>
                            <div className={'p-4 sm:p-4 md:px-5 md:py-3 h-full'}>

                                <div className={'flex flex-col gap-2'}></div>

                            </div>
                        </div>
                    </div>
                    <div className={'col-span-12 sm:col-span-12 md:col-span-12 xl:col-span-4'}>
                        <div className={'card bg-white flex flex-col border-1 border-light rounded-[16px]'}>
                            <div
                                className={'card-header p-4 sm:p-4 md:px-5 md:py-4 flex justify-between'}>
                                <div
                                    className={'font-semibold text-xs sm:text-sm md:text-base flex gap-3 items-center'}>
                                    Weekly Project Hours Breakdown
                                </div>
                            </div>
                            <div className={'p-4 sm:p-4 md:px-5 md:py-3 h-full'}>

                            </div>
                        </div>
                    </div>
                </div>
                <div className={'grid grid-cols-1'}>
                    <div className={'grid-cols-1'}>
                        <div className={'flex items-center justify-between mb-2'}>
                            <div
                                className={'font-semibold text-base flex gap-3 items-center'}>
                                Project Status
                            </div>
                            <div>
                                <div className="relative sm:block">
                                    <SearchInput
                                        placeholder="Search Projects"
                                    />

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={'grid grid-cols-2 gap-4'}>
                        <div className={'col-span-2 sm:col-span-2 md:col-span-2 lg:col-span-1'}>
                            <div className={'flex gap-2 flex-col rounded-xl p-4 border-1 border-light bg-white'}>
                                <div className={'text-sm sm:text-sm md:text-base font-bold'}>
                                    Project Alpha
                                </div>
                                <div>
                                    <div
                                        className="bg-gray-100 h-2 gap-2 w-full block rounded-3xl overflow-hidden">
                                        <div className="bg-[#22C55E] h-full w-5 rounded-3xl" style={{width: "10%"}}/>
                                    </div>
                                </div>
                                <div className={'flex gap-1 justify-between'}>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        16.0 hours logged (2%)
                                    </div>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        1000 hours target
                                    </div>
                                </div>


                            </div>
                        </div>
                        <div className={'col-span-2 sm:col-span-2 md:col-span-2 lg:col-span-1'}>
                            <div className={'flex gap-2 flex-col rounded-xl p-4 border-1 border-light bg-white'}>
                                <div className={'text-sm sm:text-sm md:text-base font-bold'}>
                                    Project Alpha
                                </div>
                                <div>
                                    <div
                                        className="bg-gray-100 h-2 gap-2 w-full block rounded-3xl overflow-hidden">
                                        <div className="bg-[#22C55E] h-full w-5 rounded-3xl" style={{width: "10%"}}/>
                                    </div>
                                </div>
                                <div className={'flex gap-1 justify-between'}>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        16.0 hours logged (2%)
                                    </div>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        1000 hours target
                                    </div>
                                </div>


                            </div>
                        </div>
                        <div className={'col-span-2 sm:col-span-2 md:col-span-2 lg:col-span-1'}>
                            <div className={'flex gap-2 flex-col rounded-xl p-4 border-1 border-light bg-white'}>
                                <div className={'text-sm sm:text-sm md:text-base font-bold'}>
                                    Project Alpha
                                </div>
                                <div>
                                    <div
                                        className="bg-gray-100 h-2 gap-2 w-full block rounded-3xl overflow-hidden">
                                        <div className="bg-[#22C55E] h-full w-5 rounded-3xl" style={{width: "10%"}}/>
                                    </div>
                                </div>
                                <div className={'flex gap-1 justify-between'}>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        16.0 hours logged (2%)
                                    </div>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        1000 hours target
                                    </div>
                                </div>


                            </div>
                        </div>
                        <div className={'col-span-2 sm:col-span-2 md:col-span-2 lg:col-span-1'}>
                            <div className={'flex gap-2 flex-col rounded-xl p-4 border-1 border-light bg-white'}>
                                <div className={'text-sm sm:text-sm md:text-base font-bold'}>
                                    Project Alpha
                                </div>
                                <div>
                                    <div
                                        className="bg-gray-100 h-2 gap-2 w-full block rounded-3xl overflow-hidden">
                                        <div className="bg-[#22C55E] h-full w-5 rounded-3xl" style={{width: "10%"}}/>
                                    </div>
                                </div>
                                <div className={'flex gap-1 justify-between'}>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        16.0 hours logged (2%)
                                    </div>
                                    <div className={'text-xs sm:text-xs md:text-sm'}>
                                        1000 hours target
                                    </div>
                                </div>


                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
