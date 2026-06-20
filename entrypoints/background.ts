export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(async ({ reason }) => {
    if (reason === 'install') {
      await browser.storage.local.set({ aiOverviewBlocked: true });
      console.log('MSGA: AI overview blocking enabled by default');
    }
  });
});
