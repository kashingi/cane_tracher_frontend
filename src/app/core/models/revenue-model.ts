export interface RevenueModel {
    id?: number;
    plantationId: number;
    plantationName?: string;
    cuttingCycleId?: number;
    cycleType?: string;
    buyerName: string;
    quantityTons?: number;
    amount: number;
    transactionDate: string;
    status?: string;
    createdAt?: string;
}


export interface RevenueRequest {
    plantationId: number;
    cuttingCycleId?: number;
    buyerName: string;
    quantityTons?: number;
    amount: number;
    transactionDate: string;
}