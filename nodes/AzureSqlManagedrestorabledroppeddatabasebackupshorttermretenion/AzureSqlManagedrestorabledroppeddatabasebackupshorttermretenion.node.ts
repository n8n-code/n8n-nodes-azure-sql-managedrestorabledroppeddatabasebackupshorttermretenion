import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlManagedrestorabledroppeddatabasebackupshorttermretenion implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Managedrestorabledroppeddatabasebackupshorttermretenion',
                name: 'N8nDevAzureSqlManagedrestorabledroppeddatabasebackupshorttermretenion',
                icon: { light: 'file:./azure-sql-managedrestorabledroppeddatabasebackupshorttermretenion.png', dark: 'file:./azure-sql-managedrestorabledroppeddatabasebackupshorttermretenion.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure SQL Database REST API manages database services.',
                defaults: { name: 'Azure SQL Managedrestorabledroppeddatabasebackupshorttermretenion' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlManagedrestorabledroppeddatabasebackupshorttermretenionApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
