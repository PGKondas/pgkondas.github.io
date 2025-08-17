function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch((err) => {
      console.error(`Error attempting to enable fullscreen: ${err.message}`);
    });
  } else {
    document.exitFullscreen();
  }
}

function fakeCloseOrMinimizeWindow() {
  window.open('https://google.com', '_blank');
}

function setDarkTheme()
{
  document.documentElement.style.setProperty('--dropdown-bg', '#222222');
  document.documentElement.style.setProperty('--dropdown-bg', '#222222');
}
function setBlueTheme()
{
  document.documentElement.style.setProperty('--dropdown-bg', '#222222');
  document.documentElement.style.setProperty('--dropdown-bg', '#222222');
}
function setLightTheme()
{
  document.documentElement.style.setProperty('--dropdown-bg', '#222222');
  document.documentElement.style.setProperty('--dropdown-bg', '#222222');
}
