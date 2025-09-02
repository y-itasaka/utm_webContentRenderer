public with sharing class WebContentController {
    @AuraEnabled(cacheable=true)
    public static String getHtmlContent(Id recordId) {
        WebContentForBaseupp__c content = [
            SELECT Body__c FROM WebContentForBaseupp__c
            WHERE Id = :recordId
            LIMIT 1
        ];
        return content.Body__c;
    }
}
