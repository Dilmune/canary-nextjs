export const dynamic = "force-dynamic";

export default function SsrPage() {
	return (
		<main>
			<h1>dcs-next-ssr-marker</h1>
			<p>{new Date().toISOString()}</p>
		</main>
	);
}
