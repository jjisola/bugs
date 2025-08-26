# Default target: run the dev server
.DEFAULT_GOAL := dev

.PHONY: dev install build start clean

dev:
	cd web && npm run dev

install:
	cd web && npm ci

build:
	cd web && npm run build

start:
	cd web && npm start

clean:
	# delete Next build output (safe to ignore errors if missing)
	- cd web && rmdir /s /q .next 2>nul || true