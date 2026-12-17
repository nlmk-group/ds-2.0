import './BackgroundToolbar';
import './DeviceToolbar';
import './DensityToolbar';
import './PaletteToolbar';

const metadata = document.querySelector<HTMLMetaElement>('meta[name="ds-package"]')!;

const label = document.createElement('code');
label.className = 'ds-package-label';
const release = document.createElement('span');
release.textContent = `v${metadata.dataset.version}`;
label.append(`${metadata.content} — `, release);

function mountPackageLabel() {
  if (label.isConnected) return;
  document.getElementById('storybook-sidebar-region')?.append(label);
}

// Мобильное меню монтируется в портале вне #root.
const observer = new MutationObserver(mountPackageLabel);
observer.observe(document.body, { childList: true, subtree: true });
mountPackageLabel();
