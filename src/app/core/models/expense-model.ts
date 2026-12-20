export interface ExpenseModel {

    id?: number;
    plantationId: number;
    plantationName?: string;
    cuttingCycleId?: number;
    cycleType?: string;
    category: string;
    description?: string;
    transactionDate: string;
    amount: number;
    status?: string;
    createdAt?: string;
}
export interface ExpenseRequest {
    plantationId: number;
    cuttingCycleId?: number;
    category: string;
    description?: string;
    transactionDate: string;
    amount: number;
}