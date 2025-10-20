export class PollEventDto {
    id: string;
    adminKey: string;

    title: string;
    description: string;
    creatorEmail: string;
    creatorName: string;

    version: number;
    createdAt: Date;
    updatedAt: Date;
}
