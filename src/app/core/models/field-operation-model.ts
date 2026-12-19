export interface FieldOperationModel {
    id?: number;
    plantationId: number;
    plantationName?: string;
    cuttingCycleId?: number;
    cycleType?: string;
    operationType: string;
    description?: string;
    operationDate: string;
    cost?: number;
    status?: string;
    createdAt?: string;
}

export interface FieldOperationRequest {
    plantationId: number;
    cuttingCycleId?: number;
    operationType: string;
    description?: string;
    operationDate: string;
    cost?: number;
}