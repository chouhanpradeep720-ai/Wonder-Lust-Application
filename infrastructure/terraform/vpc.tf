module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "6.7.0"

  name = "wanderlust-prod-vpc"
  cidr = "10.30.0.0/16"

  azs = [
    "ap-south-1a",
    "ap-south-1b"
  ]

  public_subnets = [
    "10.30.1.0/24",
    "10.30.2.0/24"
  ]

  private_subnets = [
    "10.30.11.0/24",
    "10.30.12.0/24"
  ]

  enable_nat_gateway = false
  single_nat_gateway = false

  enable_dns_support   = true
  enable_dns_hostnames = true

  map_public_ip_on_launch = true

  tags = {
    Environment = "production"
    Project     = "Wanderlust"
    ManagedBy   = "Terraform"
  }
}
