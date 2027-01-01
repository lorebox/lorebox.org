.PHONY: install preview test build dist browser-install test-browser

install:
	npm ci

preview test build dist:
	npm run $@

browser-install:
	npx --no-install playwright install chromium --only-shell

test-browser: build
	npm run test:preview
	npm run test:en
