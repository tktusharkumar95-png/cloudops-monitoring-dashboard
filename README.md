<<<<<<< HEAD
# CloudOps Monitoring Dashboard

A static CloudOps dashboard created for hands-on Azure DevOps CI/CD practice.

## Run locally

Requires Node.js 20 or later.

```bash
npm test
npm run build
```

The production website is generated in `dist/`. You can open `dist/index.html` directly, or serve the folder using Nginx.

## Azure VM deployment

1. Create an Ubuntu VM and allow inbound TCP 22 (SSH) and TCP 80 (HTTP) in its Network Security Group.
2. Install Nginx: `sudo apt update && sudo apt install -y nginx`
3. Make the Nginx web root writable by your SSH deployment user. Replace `azureuser` with your actual SSH username:

```bash
sudo chown -R azureuser:www-data /var/www/html
sudo find /var/www/html -type d -exec chmod 755 {} \;
sudo find /var/www/html -type f -exec chmod 644 {} \;
```

4. In Azure DevOps, create an SSH service connection to the VM. In this sample YAML its name is `Azure-VM-SSH`; change the YAML if your service connection has another name.
5. Import this Git repository into Azure DevOps and create a pipeline using `azure-pipelines.yml`.
6. The pipeline builds and tests the project, publishes the `dist` artifact, and deploys it to `/var/www/html`.

Browse to `http://YOUR_AZURE_VM_PUBLIC_IP`.

## Learning objectives

- GitHub source control and Azure Repos import
- Azure Pipelines YAML
- Node.js build and test stages
- Pipeline artifacts
- SSH-based deployment
- Nginx static hosting
=======
# cloudops-monitoring-dashboard
Creating a cloudops-monitoring-dashboard with ADO 
>>>>>>> edcd7218755edbbfda9e54f75157ee400d5af1da
