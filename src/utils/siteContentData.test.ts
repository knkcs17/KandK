import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_ITEMS,
  INSIGHT_POSTS,
  LEGAL_PAGE_LIST,
  COMPANY_PRINCIPLES,
  filterPortfolioByGroup,
  filterInsightsByCategory,
  isLegalPageId,
  parsePageFromHash,
} from './siteContentData';

test('includes all 9 original portfolio items, 4 legal documents, 4 company principles, and insights posts', () => {
  assert.equal(PORTFOLIO_ITEMS.length, 9);
  assert.equal(LEGAL_PAGE_LIST.length, 4);
  assert.equal(COMPANY_PRINCIPLES.length, 4);
  assert.ok(INSIGHT_POSTS.length >= 4);
});

test('filterPortfolioByGroup accurately filters categories', () => {
  assert.equal(filterPortfolioByGroup(PORTFOLIO_ITEMS, 'all').length, 9);
  const mediaItems = filterPortfolioByGroup(PORTFOLIO_ITEMS, 'media');
  assert.equal(mediaItems.length, 3);
  assert.ok(mediaItems.some((item) => item.title === 'YouTube & Social Media'));

  const langItems = filterPortfolioByGroup(PORTFOLIO_ITEMS, 'languages');
  assert.equal(langItems.length, 2);
});

test('filterInsightsByCategory filters posts accurately', () => {
  assert.equal(filterInsightsByCategory(INSIGHT_POSTS, 'all').length, INSIGHT_POSTS.length);
  const langPosts = filterInsightsByCategory(INSIGHT_POSTS, 'Languages');
  assert.equal(langPosts.length, 1);
  assert.equal(langPosts[0].relatedService, 'Language Services');
});

test('parsePageFromHash and isLegalPageId resolve all dedicated page routes cleanly', () => {
  assert.equal(parsePageFromHash('#page/portfolio'), 'portfolio');
  assert.equal(parsePageFromHash('#page/about'), 'about');
  assert.equal(parsePageFromHash('#page/insights'), 'insights');
  assert.equal(parsePageFromHash('#page/drive'), 'drive');
  assert.equal(parsePageFromHash('#page/privacy-policy'), 'privacy-policy');
  assert.equal(parsePageFromHash('#page/terms-and-conditions'), 'terms-and-conditions');
  assert.equal(parsePageFromHash('#page/cookie-policy'), 'cookie-policy');
  assert.equal(parsePageFromHash('#page/disclaimer'), 'disclaimer');
  assert.equal(parsePageFromHash('#services'), 'home');
  assert.equal(parsePageFromHash(''), 'home');

  assert.equal(isLegalPageId('privacy-policy'), true);
  assert.equal(isLegalPageId('disclaimer'), true);
  assert.equal(isLegalPageId('portfolio'), false);
});
