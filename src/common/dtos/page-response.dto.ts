import { ApiProperty } from "@nestjs/swagger";

export class PageResponseDto<T> {
  @ApiProperty({description: 'Total elements'})
  totalElements: number;

  @ApiProperty({description: 'Total pages'})
  totalPages: number;

  @ApiProperty({description: 'Current page number'})
  currentPage: number;

  @ApiProperty({description: 'Number of elements per page'})
  pageSize: number;

  results: T[];
}