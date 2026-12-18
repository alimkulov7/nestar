declare module 'graphql-upload' {
	import type { GraphQLScalarType } from 'graphql';
import type { RequestHandler } from 'express';

	export const GraphQLUpload: GraphQLScalarType;
	export function graphqlUploadExpress(options?: { maxFileSize?: number; maxFiles?: number }): RequestHandler;

	export interface FileUpload {
		filename: string;
		mimetype: string;
		encoding: string;
		createReadStream(): NodeJS.ReadableStream;
	}
}
