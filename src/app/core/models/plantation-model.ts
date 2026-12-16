export interface PlantationModel {
  id?: number;
  locationName: string;
  totalAcres: number;
  leasingStartDate: string;
  status: string;
  ownerId?: number;
  createdAt?: string;
  updatedAt?: string;
}
