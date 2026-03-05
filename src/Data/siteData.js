import data from "../Data/Data.json";

export const { posts, categories, siteInfo } = data;

export const featuredPosts = posts.filter((post) => post.featured);

export const latestPosts = posts.filter((post) => !post.featured);

export const authors = [...new Map(posts.map((post) => [post.author.name, post.author])).values()];
