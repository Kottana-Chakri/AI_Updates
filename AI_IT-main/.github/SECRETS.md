# GitHub Actions Secrets Documentation

This document outlines the secrets needed for the GitHub Actions workflows to function properly.

## Required Secrets

### Deployment Secrets

#### Vercel (Frontend Deployment)
- `VERCEL_TOKEN`: Your Vercel API token
- `VERCEL_ORG_ID`: Your Vercel organization ID
- `VERCEL_PROJECT_ID`: Your Vercel project ID

#### Railway (Backend Deployment)
- `RAILWAY_TOKEN`: Your Railway API token

#### Render (Alternative Backend Deployment)
- `RENDER_API_KEY`: Your Render API key
- `RENDER_DEPLOY_HOOK_URL`: Your Render deploy hook URL

#### Docker Hub (Container Registry)
- `DOCKER_USERNAME`: Your Docker Hub username
- `DOCKER_PASSWORD`: Your Docker Hub password/token

### Application Secrets

#### Google Gemini AI
- `GEMINI_API_KEY`: Your Google Gemini API key (for CI testing)

#### Environment Variables
- `VITE_API_BASE_URL`: Base URL for your API in production

### Notification Secrets (Optional)

#### Slack Notifications
- `SLACK_WEBHOOK_URL`: Slack webhook URL for deployment notifications

### Code Quality Secrets (Optional)

#### SonarCloud
- `SONAR_TOKEN`: SonarCloud token for code quality analysis

#### Codecov
- `CODECOV_TOKEN`: Codecov token for code coverage reports

## How to Add Secrets

1. Go to your GitHub repository
2. Click on "Settings" tab
3. Navigate to "Secrets and variables" > "Actions"
4. Click "New repository secret"
5. Add the secret name and value

## Environment-Specific Configuration

### Development
- No secrets required for local development
- Use `.env` files for local configuration

### Staging
- Same secrets as production but pointing to staging environments
- Consider using separate API keys for staging

### Production
- All secrets listed above
- Ensure production API keys have appropriate rate limits
- Use strong, unique passwords

## Security Best Practices

1. **Rotate secrets regularly**
2. **Use least privilege principle** - give secrets only necessary permissions
3. **Monitor secret usage** in GitHub Actions logs
4. **Never commit secrets to code** - always use environment variables
5. **Use different secrets for different environments**

## Troubleshooting

### Common Issues

1. **Deployment failures**
   - Check if all required secrets are set
   - Verify secret values are correct
   - Ensure tokens haven't expired

2. **API rate limits**
   - Use separate API keys for CI/CD vs production
   - Implement proper retry logic

3. **Permission errors**
   - Verify tokens have necessary permissions
   - Check organization/team access settings
