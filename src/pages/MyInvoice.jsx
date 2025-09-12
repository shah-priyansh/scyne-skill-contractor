import React from "react";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table.jsx";
import {
    Pagination,
    PaginationContent, PaginationEllipsis,
    PaginationItem,
    PaginationLink, PaginationNext,
    PaginationPrevious
} from "@/components/ui/pagination.jsx";


export default function MyInvoice() {
    return (
        <div>
            <div className={'p-3 sm:p-3 md:p-5 page-top-head border-b border-light min-h-[74px]'}>
                <div className={'flex flex-col gap-3'}>
                    <div className={'text-base sm:text-base md:text-xl font-bold'}>My Invoice</div>
                </div>
            </div>
            <div className={'grid grid-cols-12'}>
                <div className={'col-span-8'}>
                    <div className={'p-3 sm:p-3 md:p-5 bg-gray-50'}>
                        <div className={'bg-white rounded-xl border-1 border-light overflow-hidden'}>
                            <Table className={'w-[100%] md:w-full'}>
                                <TableHeader>
                                    <TableRow className={'text-sm font-semibold bg-[var(--bg-light)]'}>
                                        <TableHead>Invoice ID</TableHead>
                                        <TableHead>Issued Date	</TableHead>
                                        <TableHead>Period	</TableHead>
                                        <TableHead>Hours</TableHead>
                                        <TableHead>Amount	</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#E1E9F7] px-3 py-1 items-center text-[#376BDD] font-medium mt-auto'}>
                                                Issued
                                            </div>
                                        </TableCell>

                                    </TableRow>

                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#EBECED] px-3 py-1 items-center text-[#5E5E5F] font-medium mt-auto'}>
                                                Draft
                                            </div>
                                        </TableCell>

                                    </TableRow>
                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#FDF8E7] px-3 py-1 items-center text-[#EAB308] font-medium mt-auto'}>
                                                Pending
                                            </div>
                                        </TableCell>

                                    </TableRow>
                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#F7E7E8] px-3 py-1 items-center text-[#EF4444] font-medium mt-auto'}>
                                                Overdue
                                            </div>
                                        </TableCell>

                                    </TableRow>
                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#E1E9F7] px-3 py-1 items-center text-[#376BDD] font-medium mt-auto'}>
                                                Issued
                                            </div>
                                        </TableCell>

                                    </TableRow>
                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#E1E9F7] px-3 py-1 items-center text-[#376BDD] font-medium mt-auto'}>
                                                Issued
                                            </div>
                                        </TableCell>

                                    </TableRow>
                                    <TableRow className={'font-medium hover:bg-[#F7F8FA] transition-colors'}>
                                        <TableCell>INV-20250908-1	</TableCell>
                                        <TableCell>Sep 8, 2025	</TableCell>
                                        <TableCell>Aug 1 - Aug 31, 2025	</TableCell>
                                        <TableCell>51.0	</TableCell>
                                        <TableCell>A$2805.00	</TableCell>
                                        <TableCell>
                                            <div
                                                className={'text-[12px] inline-flex gap-2 rounded-3xl bg-[#E1E9F7] px-3 py-1 items-center text-[#376BDD] font-medium mt-auto'}>
                                                Issued
                                            </div>
                                        </TableCell>

                                    </TableRow>
                                </TableBody>

                            </Table>
                        </div>

                        <div className={'mt-4'}>
                            <Pagination>
                                <PaginationContent
                                    className="flex items-center justify-center gap-0 border rounded-md divide-x bg-white">
                                    {/* Previous button */}
                                    <PaginationItem>
                                        <PaginationPrevious
                                            href="#"
                                            className="px-3 py-2 flex items-center gap-1 text-sm border-0 hover:bg-[#F9FAFB]"
                                        >
                                            ← Previous
                                        </PaginationPrevious>
                                    </PaginationItem>

                                    {/* Page numbers */}
                                    <PaginationItem>
                                        <PaginationLink
                                            href="#"
                                            className="px-3 py-2 text-sm hover:bg-[#F9FAFB]"
                                        >
                                            1
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink
                                            href="#"
                                            className="px-3 py-2 text-sm hover:bg-[#F9FAFB]"
                                        >
                                            2
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink
                                            href="#"
                                            className="px-3 py-2 text-sm hover:bg-[#F9FAFB]"
                                        >
                                            3
                                        </PaginationLink>
                                    </PaginationItem>

                                    {/* Ellipsis */}
                                    <PaginationItem>
                                        <PaginationEllipsis className="px-3 py-2 hover:bg-[#F9FAFB]"/>
                                    </PaginationItem>

                                    {/* Remaining pages */}
                                    <PaginationItem>
                                        <PaginationLink
                                            href="#"
                                            className="px-3 py-2 text-sm hover:bg-[#F9FAFB]"
                                        >
                                            8
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink
                                            href="#"
                                            className="px-3 py-2 text-sm hover:bg-[#F9FAFB]"
                                        >
                                            9
                                        </PaginationLink>
                                    </PaginationItem>
                                    <PaginationItem>
                                        <PaginationLink
                                            href="#"
                                            className="px-3 py-2 text-sm hover:bg-[#F9FAFB]"
                                        >
                                            10
                                        </PaginationLink>
                                    </PaginationItem>

                                    {/* Next button */}
                                    <PaginationItem>
                                        <PaginationNext
                                            href="#"
                                            className="px-3 py-2 flex items-center gap-1 text-sm border-0 hover:bg-[#F9FAFB]"
                                        >
                                            Next →
                                        </PaginationNext>
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
