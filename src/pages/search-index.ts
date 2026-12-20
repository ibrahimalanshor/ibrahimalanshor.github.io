import { getCollection } from "astro:content";
import dayjs from "dayjs";

export async function GET() {
    const blogs = await getCollection('blog')

    return new Response(JSON.stringify(blogs.map(blog => ({
        id: blog.id,
        dateFormatted: dayjs(blog.data.date).format('DD MMM'),
        tags: blog.data.tag,
        title: blog.data.title,
        url: `/blog/${blog.id}`
    }))));
}