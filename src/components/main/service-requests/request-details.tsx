
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { priorityStyles, statusStyles } from "./constants";
import type { ServiceRequest } from "./data";

function DetailField({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <div className="mt-1 font-medium text-gray-800 dark:text-white">
                {children}
            </div>
        </div>
    );
}

interface RequestDetailsProps {
    request: ServiceRequest;
    onClose: () => void;
    onApprove: () => void;
}

export default function RequestDetails({
    request,
    onClose,
    onApprove,
}: RequestDetailsProps) {
    const isResolved =
        request.status === "Approved" ||
        request.status === "Rejected";

    return (
        <Card>
            <CardContent className="space-y-5 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Selected Service Request
                        </p>
                        <h2 className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
                            {request.id}
                        </h2>
                    </div>

                    <Button variant="outline" onClick={onClose}>
                        Close Details
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <DetailField label="Equipment">
                        {request.equipment} ({request.equipmentId})
                    </DetailField>

                    <DetailField label="Location">
                        {request.location}
                    </DetailField>

                    <DetailField label="Reported By">
                        {request.reportedBy}
                    </DetailField>

                    <DetailField label="Reported Date">
                        {request.date}
                    </DetailField>

                    <DetailField label="Priority">
                        <Badge className={priorityStyles[request.priority]}>
                            {request.priority}
                        </Badge>
                    </DetailField>

                    <DetailField label="Status">
                        <Badge className={statusStyles[request.status]}>
                            {request.status}
                        </Badge>
                    </DetailField>
                </div>

                <div className="border-t border-gray-200 pt-4 dark:border-gray-800">
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                        Issue Description
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                        {request.description}
                    </p>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
                    <Button
                        disabled={isResolved}
                        onClick={onApprove}
                    >
                        Approve Request
                    </Button>

                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
