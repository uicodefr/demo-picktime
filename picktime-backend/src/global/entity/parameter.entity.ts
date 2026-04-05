import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'global_parameter' })
export class ParameterEntity {
    @PrimaryColumn({ name: 'name', length: 200 })
    name!: string;

    @Column({ name: 'value', nullable: false, length: 500 })
    value!: string;

    @Column({ name: 'is_client_view', default: false })
    isClientView!: boolean;
}
