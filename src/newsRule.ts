// One rule for "is this post daily news?". Pages and both sitemaps read it, so
// robots tags and sitemap URLs cannot disagree.
//
// News lives in folders that start with a date (2026-12-19-global-ai-...).
// Those pages stay open to readers but are kept out of search results.
// Some long-form articles also live in dated folders. They are listed here by
// the part after the date, and stay in search results.
//
// Pass the folder name (or a post id), not the slug: a few posts set their own slug.
const DATED_FOLDER = /^\d{4}-\d{2}-\d{2}-/;

const EVERGREEN_DATED_FOLDERS = new Set([
	'sagittis-purus',
	'lorem-ipsum',
	'using-mdx',
	'markdown-style-guide',
	'future-of-software-development',
	'express-5-rest-api-crud',
	'dotnet-10-api-sql-server',
	'monolith-to-microservices-real-world-2026',
	'event-driven-architecture-rabbitmq-2026',
	'vertical-slice-architecture-2026',
	'native-aot-dotnet-10-2026',
	'signals-angular-vs-react-2026',
	'dapper-vs-ef-core-enterprise-2026',
	'prompt-engineering-system-design-2026',
	'custom-ai-agent-semantic-kernel-dotnet-2026',
	'code-review-in-ai-era-2026',
	'4-years-developer-retrospective-2026',
	'senior-dev-beyond-coding-2026',
	'managing-technical-debt-systematically-2026',
	'cqrs-event-sourcing-production-2026',
	'saga-pattern-distributed-transaction-2026',
	'ddd-theory-to-real-world-2026',
	'grpc-vs-rest-vs-graphql-2026',
	'redis-patterns-senior-must-know-2026',
	'postgresql-performance-tuning-2026',
	'mcp-build-your-own-ai-tool-2026',
	'rag-architecture-production-2026',
	'vibe-coding-claude-code-daily-2026',
	'good-code-review-2026',
	'oncall-survival-guide-2026',
	'mid-to-senior-transition-2026',
	'techsauce-ai-startup-thailand-2026',
	'open-source-dev-tools-trends-2026',
	'platform-engineering-small-teams-2026',
	'engineering-productivity-metrics-2026',
	'team-topologies-growing-dev-teams-2026',
	'feature-flags-safe-release-2026',
	'slo-error-budget-product-teams-2026',
	'senior-to-staff-engineer-2026',
]);

function folderOf(idOrFolder: string): string {
	return idOrFolder.split('/')[0];
}

/** Articles I wrote outside the news stream: folders without a date. */
export function isOwnArticle(idOrFolder: string): boolean {
	return !DATED_FOLDER.test(folderOf(idOrFolder));
}

export function isNewsPost(idOrFolder: string): boolean {
	const folder = folderOf(idOrFolder);
	return DATED_FOLDER.test(folder) && !EVERGREEN_DATED_FOLDERS.has(folder.replace(DATED_FOLDER, ''));
}
