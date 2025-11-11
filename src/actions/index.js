export function BlogsLoader({ request, params }) {
  const data = { some: 'thing' };
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; utf-8',
    },
  });
}
export function BlogLoader({ request, params }) {
  const data = { some: 'thing' };
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; utf-8',
    },
  });
}
