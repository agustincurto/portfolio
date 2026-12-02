# Makefile for Agustin Curto Strasorier Portfolio

# Colors
YELLOW=\033[0;33m
GREEN=\033[0;32m
RED=\033[0;31m
BLUE=\033[0;34m
NC=\033[0m # No Color

# Default target
.PHONY: all
all: check-env install

# Check environment
.PHONY: check-env
check-env:
	@printf "$(BLUE)Checking environment...$(NC)\n"
	@printf "Node version: %s\n" "$$(node -v)"
	@printf "NPM version: %s\n" "$$(npm -v)"
	@node -e "if (+process.versions.node.split('.')[0] < 18) { console.error('Node.js 18.x or higher is required'); process.exit(1) } else { console.log('Node.js version OK') }"

# Install dependencies
.PHONY: install
install: check-env
	@printf "$(BLUE)Installing dependencies...$(NC)\n"
	npm install
	@printf "$(GREEN)Dependencies installed successfully!$(NC)\n"

# Run development server
.PHONY: dev
dev:
	@printf "$(BLUE)Starting development server...$(NC)\n"
	npm run dev

# Build the static site into out/
.PHONY: build
build:
	@printf "$(BLUE)Building for production...$(NC)\n"
	npm run build
	@printf "$(GREEN)Build completed successfully! Output in out/$(NC)\n"

# Serve the last build from out/
.PHONY: start
start:
	@test -d out || (printf "$(RED)No build found. Run 'make build' first.$(NC)\n" && exit 1)
	@printf "$(BLUE)Serving out/ ...$(NC)\n"
	npm run start

# Build and serve, to check the production version locally
.PHONY: preview
preview: build start

# Update dependencies
.PHONY: update
update:
	@printf "$(BLUE)Updating dependencies...$(NC)\n"
	npm update
	@printf "$(GREEN)Dependencies updated successfully!$(NC)\n"

# Clean project
.PHONY: clean
clean:
	@printf "$(BLUE)Cleaning project...$(NC)\n"
	rm -rf node_modules
	rm -rf .next
	rm -rf out
	@printf "$(GREEN)Project cleaned successfully!$(NC)\n"

# Reinstall dependencies
.PHONY: reinstall
reinstall: clean install
	@printf "$(GREEN)Dependencies reinstalled successfully!$(NC)\n"

# Lint code
.PHONY: lint
lint:
	@printf "$(BLUE)Linting code...$(NC)\n"
	npm run lint

# Format code
.PHONY: format
format:
	@printf "$(BLUE)Formatting code...$(NC)\n"
	npm run format

# Help
.PHONY: help
help:
	@printf "$(YELLOW)Available commands:$(NC)\n"
	@printf "  $(GREEN)make install$(NC)    - Install dependencies\n"
	@printf "  $(GREEN)make dev$(NC)        - Start development server\n"
	@printf "  $(GREEN)make build$(NC)      - Build the static site into out/\n"
	@printf "  $(GREEN)make start$(NC)      - Serve the last build\n"
	@printf "  $(GREEN)make preview$(NC)    - Build and serve\n"
	@printf "  $(GREEN)make update$(NC)     - Update dependencies\n"
	@printf "  $(GREEN)make clean$(NC)      - Clean project\n"
	@printf "  $(GREEN)make reinstall$(NC)  - Clean and reinstall dependencies\n"
	@printf "  $(GREEN)make lint$(NC)       - Lint code\n"
	@printf "  $(GREEN)make format$(NC)     - Format code with Prettier\n"
	@printf "  $(GREEN)make help$(NC)       - Show this help message\n"
