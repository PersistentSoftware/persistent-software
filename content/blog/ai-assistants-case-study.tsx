import type { Post } from '@/lib/blog';
import { Figure } from '@/components/ps/figure';

const IMAGES = '/blog/ai-assistants-case-study';

function Body() {
  return (
    <>
      <h2>Results at a glance</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Result</th>
              <th>Week 4</th>
              <th>Week 12</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Branded questions answered correctly (domain, founder, product)</td>
              <td>96%</td>
              <td>
                <strong>100%</strong> (27 of 27), on ChatGPT, Claude and Gemini
              </td>
            </tr>
            <tr>
              <td>Service questions answered correctly (React Native, AI search optimization)</td>
              <td>61%</td>
              <td>
                <strong>89%</strong> (16 of 18)
              </td>
            </tr>
            <tr>
              <td>Answers that name the studio</td>
              <td>52%</td>
              <td>
                <strong>62%</strong>
              </td>
            </tr>
            <tr>
              <td>Correct answers on Claude</td>
              <td>28%</td>
              <td>
                <strong>39%</strong>, a 40% relative gain
              </td>
            </tr>
            <tr>
              <td>Answers citing persistentsoftware.com</td>
              <td>52%</td>
              <td>
                <strong>59%</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Week 4 is the first full measurement after the website fixes; week 12 is 9 December
        2026.
      </p>

      <h2>The challenge</h2>
      <p>
        When a buyer asks an AI assistant about Persistent Software, the assistant has to tell
        a one-person studio apart from a publicly traded company whose name differs by one
        word. At the start, it usually couldn&rsquo;t.
      </p>
      <ul>
        <li>
          <strong>AI assistants described the wrong company.</strong> In the September
          baseline, 41% of answers confused the studio with another business, most often
          Persistent Systems.
        </li>
        <li>
          <strong>The founder was invisible.</strong> Asked &ldquo;Who runs Persistent
          Software?&rdquo;, no assistant named Chris Sweigard: 0 of 8 answers.
        </li>
        <li>
          <strong>Off-site data pointed elsewhere.</strong> People-data sites listed the
          founder under other employers, and the studio&rsquo;s GitHub repository still carried
          an outdated description.
        </li>
      </ul>
      <p>
        For a studio that wins work by referral, a prospect who checks with ChatGPT and reads
        about the wrong company is a lost lead.
      </p>

      <h2>What we did</h2>
      <p>
        The work ran in two phases: make the website unambiguous to machines, then give AI
        assistants independent sources that agree with it.
      </p>
      <ol>
        <li>
          <strong>Website fixes (16 Sep).</strong> Structured data that names the organization
          and its founder and links them to their profiles; an llms.txt summary for AI
          crawlers; an FAQ that answers the confusion directly (&ldquo;Is Persistent Software
          the same as Persistent Systems?&rdquo;); and a canonical www domain.
        </li>
        <li>
          <strong>Founder and company profiles (Oct–Nov).</strong> Chris Sweigard&rsquo;s
          LinkedIn updated to Persistent Software; a dedicated GitHub organization with a
          current description; both linked from the site&rsquo;s structured data.
        </li>
        <li>
          <strong>Social proof on the site (14 Nov).</strong> Four LinkedIn recommendations
          from past clients and colleagues, published on the <a href="/about">About page</a>,
          and a reworked home page leading with a client quote and live work such as
          BeerXchange.
        </li>
        <li>
          <strong>Faster indexing (14 Nov).</strong> IndexNow submissions to Bing on every
          deploy, plus reindex requests in Google Search Console, so search-backed assistants
          see changes sooner.
        </li>
      </ol>

      <h2>Results</h2>
      <p>
        By week 12, every AI assistant tested identified Persistent Software correctly
        whenever the question named its domain, its founder or its product, and nearly always
        when it named one of its services.
      </p>
      <Figure
        src={`${IMAGES}/results-by-question-type.png`}
        alt="Bar chart of correct answers by question type, week 4 against week 12: questions naming the domain, founder or product 96% to 100%; questions naming a service 61% to 89%; all question types 44% to 51%."
        ratio="1344/614"
        fit="contain"
        caption="144 hand-reviewed answers per round, 108 with web search. Week 4 = 14 Oct 2026, week 12 = 9 Dec 2026."
      />
      <ul>
        <li>
          <strong>Claude improved the most.</strong> Correct answers rose from 28% to 39%, and
          Claude answered the AI search optimization question correctly for the first time,
          quoting the studio&rsquo;s About page.
        </li>
        <li>
          <strong>ChatGPT leads.</strong> It identified the studio correctly in 69% of answers,
          up from 61%, including every &ldquo;What is Persistent Software?&rdquo; question.
        </li>
        <li>
          <strong>Gemini now names the studio far more often.</strong> Answers that mention
          Persistent Software alongside Persistent Systems more than doubled, from 5 to 12.
        </li>
        <li>
          <strong>The new profiles are being read.</strong> Claude now draws on the
          studio&rsquo;s GitHub organization, ChatGPT finds the founder&rsquo;s LinkedIn, and
          live client work from the home page appears in 10 answers, up from 3.
        </li>
      </ul>

      <h2>What we learned, and what&rsquo;s next</h2>
      <p>
        On-site work wins the questions that carry a distinctive detail; the bare company name
        needs independent sources.
      </p>
      <ul>
        <li>
          <strong>Specific questions are won on your own site.</strong> Once the domain,
          founder and services were described clearly and consistently, assistants answered
          those questions almost perfectly.
        </li>
        <li>
          <strong>A shared name is won off-site.</strong> Asked only &ldquo;What is Persistent
          Software?&rdquo;, some assistants search for the larger company before they reach the
          studio&rsquo;s site. Third-party mentions that pair the name with the founder are the
          next lever.
        </li>
        <li>
          <strong>Next for Persistent Software:</strong> launch posts for its tokenlog product,
          independent articles and podcast mentions, and a review-platform listing, so the
          studio&rsquo;s own clients are what assistants find when asked for reviews.
        </li>
      </ul>

      <h2>How we measured</h2>
      <ul>
        <li>
          <strong>12 questions</strong> a buyer might ask about the studio, from &ldquo;What is
          Persistent Software?&rdquo; to &ldquo;Does Persistent Software do React
          Native?&rdquo;
        </li>
        <li>
          <strong>Three assistants:</strong> ChatGPT, Claude and Gemini, on the same model
          versions at weeks 4, 8 and 12.
        </li>
        <li>
          <strong>144 answers a round:</strong> each question asked three times with web search
          and once without. Results above are the 108 search answers.
        </li>
        <li>
          <strong>Every answer read by hand</strong> and labelled correct, partial, confused or
          not found.
        </li>
        <li>
          <strong>Sample size:</strong> with 108 answers a round, the overall change from 44%
          to 51% is directional rather than statistically conclusive; the gains on branded and
          service questions are larger and consistent across rounds.
        </li>
      </ul>
    </>
  );
}

const post: Post = {
  slug: 'ai-assistants-case-study',
  title: 'Case study: getting AI assistants to find Persistent Software',
  description:
    'Persistent Software shares its name with Persistent Systems, a global IT company. In 12 weeks, ChatGPT, Claude and Gemini went to answering every question about its domain, founder or product correctly, and service questions from 61% to 89%.',
  published: '2026-12-09',
  tags: ['AI search', 'AEO', 'Case study'],
  related: { label: 'AI search optimization', href: '/ai-search' },
  image: `${IMAGES}/results-by-question-type.png`,
  cardTitle: 'Getting AI assistants to find us.',
  Body
};

export default post;
