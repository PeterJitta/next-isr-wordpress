    import { revalidatePath } from 'next/cache';

    export async function GET(request: unknown) {
        const id = (request as any)?.nextUrl!.searchParams.get('id');
        if (id) {
            revalidatePath(`/blog/${id}`);
            return new Response(`Revalidated blog ID: ${id}`, { status: 200 });
        }
        return new Response('ID not provided', { status: 400 });
    }