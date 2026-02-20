# Makefile for RONLON Scrubber Python

.PHONY: help install dev build clean deploy logs restart status

help:
	@echo "RONLON Scrubber Python - Available commands:"
	@echo "  make install    - Install dependencies"
	@echo "  make dev        - Run development server"
	@echo "  make build      - Build for production"
	@echo "  make clean      - Clean temporary files"
	@echo "  make deploy     - Deploy to production server"
	@echo "  make logs       - View production logs"
	@echo "  make restart    - Restart production service"
	@echo "  make status     - Check service status"

install:
	pip install -r requirements.txt

dev:
	python app.py

build:
	pip install -r requirements.txt

clean:
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	rm -rf .pytest_cache

# Production commands (run on server)
deploy:
	sudo systemctl restart w09ronlonscrubber-python
	sudo systemctl status w09ronlonscrubber-python

logs:
	sudo journalctl -u w09ronlonscrubber-python -f

restart:
	sudo systemctl restart w09ronlonscrubber-python

status:
	sudo systemctl status w09ronlonscrubber-python
