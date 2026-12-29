.PHONY: up down data test-data
up:        ## start Postgres (and api/web once added)
	docker compose up -d
down:
	docker compose down
data:      ## regenerate synthetic CSVs (seeded, reproducible)
	python data/generate_synthetic.py
test-data:
	python -m pytest data -q
