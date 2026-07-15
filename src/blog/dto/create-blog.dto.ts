import { IsNotEmpty, IsString } from "class-validator";

// export class CreateBlogDto {
//     title!: string;
//     content!: string;
// }

// یا

export class CreateBlogDto {
    @IsString()
    @IsNotEmpty({ message: "عنوان نباید خالی باشد" })
    title!: string;

    @IsString()
    @IsNotEmpty()
    content!: string;
}