import Greeting from '../../components/Greeting';
import { renderToStaticMarkup } from 'react-dom/server';

export async function GET() {
    const svgString = renderToStaticMarkup(<Greeting />);

    return new Response(svgString, {
        status: 200,
        headers: {
            'Content-Type': 'image/svg+xml',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
